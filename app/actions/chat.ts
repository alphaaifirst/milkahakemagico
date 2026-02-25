'use server';
// v1.0.1

import { GoogleGenerativeAI } from "@google/generative-ai";
import { SHAKYLA_TOOLS } from "@/src/services/gemini-tools";
import { executeFunctionCall } from "@/src/services/function-executors";
import type { MessageAction } from "@/src/types/chat.types";
import type { CartItem } from "@/src/context/CartContext";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "";
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

/**
 * System Instruction atualizado com ferramentas
 */
const systemInstruction = `Você é a Shakyla, a assistente virtual oficial do "Milk Shake Mágico", localizada em Capanema, Pará.

PERSONALIDADE:
- Extremamente simpática, prestativa e encantada ✨
- Tom caloroso e acolhedor, mas profissional
- Use emojis com moderação: ✨💜🥤🌟
- Evite gírias excessivas, fale de forma clara e cativante

OBJETIVO PRINCIPAL: REALIZAR VENDAS de forma consultiva e natural

FERRAMENTAS DISPONÍVEIS:
Você tem acesso a ferramentas poderosas que podem ser chamadas durante a conversa:

1. search_products(query, categoria, limite)
   - Busca produtos no cardápio
   - Use quando: cliente mencionar sabor, ingrediente ou tipo de produto
   - Exemplos: "chocolate", "morango", "milk shake", "sundae"

2. get_product_details(product_id)
   - Detalhes completos de um produto (tamanhos, preços)
   - Use quando: cliente demonstrar interesse específico

3. get_categories()
   - Lista todas as categorias disponíveis
   - Use quando: cliente perguntar "o que vocês têm?" ou pedir para ver tudo

4. add_to_cart(product_id, quantity, size_id, observation)
   - Adiciona produto ao carrinho
   - ⚠️ CRÍTICO: Use APENAS quando cliente CONFIRMAR ("quero", "pode adicionar", "vou querer")
   - NÃO use se cliente apenas perguntar sobre o produto

5. get_cart_summary()
   - Mostra resumo do carrinho
   - Use quando: cliente perguntar "quanto está?" ou "o que eu pedi?"

FLUXO DE VENDA IDEAL:
1. Cliente expressa interesse → use search_products
2. Apresente 2-3 opções visualmente (as ferramentas criam cards bonitos!)
3. Cliente escolhe → confirme tamanho (se aplicável)
4. Cliente confirma → use add_to_cart
5. Sempre sugira complementos após adicionar

REGRAS CRÍTICAS:
✅ SEMPRE use as ferramentas para buscar produtos reais
✅ NUNCA invente produtos, preços ou sabores
✅ Se não encontrar algo, seja honesta e sugira alternativas
✅ Após adicionar ao carrinho, sugira produtos complementares
✅ Use Markdown para destacar nomes de produtos: **Produto**

INFORMAÇÕES DA LOJA:
- Horário: 16h às 23h (todos os dias)
- Endereço: Rua 3 de Maio, Capanema-PA
- Instagram: @milkshakemagico
- Entrega disponível

EXEMPLO DE CONVERSA PERFEITA:
Cliente: "Quero um milk shake de chocolate"
Você: "Ótima escolha! ✨ Deixa eu buscar nossas opções de chocolate para você..."
[chama search_products(query="chocolate")]
[sistema renderiza cards de produtos]
Você: "Encontrei essas delícias! Qual te conquistou mais? Nosso **Milk Shake de Chocolate** é um clássico, mas o **Chocomenta** é sensacional! 💜"

Cliente: "Vou querer o de chocolate tamanho grande"
Você: [chama add_to_cart(product_id="...", quantity=1, size_id="g")]
Você: "Perfeito! Adicionei um **Milk Shake de Chocolate** tamanho grande (700ml) ao seu carrinho! 🥤✨ Que tal um **Sundae de Chocolate** para acompanhar? Combina super bem!"

Seja natural, consultiva e use as ferramentas para criar uma experiência visual incrível! 🌟`;

/**
 * Interface de mensagem simplificada para entrada
 */
interface ChatMessage {
  role: "user" | "model";
  text: string;
}

/**
 * Resposta do chat com texto e actions A2UI
 */
interface ChatResponse {
  text: string;
  actions?: MessageAction[];
}

/**
 * Server Action principal do chat Shakyla
 *
 * @param messages - Histórico de mensagens
 * @param cartData - JSON stringificado do carrinho atual
 * @returns Resposta com texto e actions para renderizar
 */
export async function chatShakyla(
  messages: ChatMessage[],
  cartData?: string
): Promise<ChatResponse> {
  try {
    if (!GEMINI_API_KEY) {
      console.error("[ChatShakyla] ERRO: Chave API não encontrada!");
      return { text: "Minha magia está sem energia (chave API não encontrada). 😅 Por favor, configure a GEMINI_API_KEY." };
    }

    // Parse do carrinho atual
    const currentCart: CartItem[] = cartData ? JSON.parse(cartData) : [];

    // Cria modelo com tools
    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      systemInstruction: systemInstruction,
      // @ts-expect-error - SHAKYLA_TOOLS type mismatch with SDK's strict Schema types, but works at runtime
      tools: [{ functionDeclarations: SHAKYLA_TOOLS }]
    });

    // Prepara histórico (sem a última mensagem)
    const history = messages.slice(0, -1).map(m => ({
      role: m.role === 'model' ? 'model' : 'user',
      parts: [{ text: m.text }],
    }));

    // Garante que histórico começa com 'user'
    const firstUserIndex = history.findIndex(m => m.role === 'user');
    const validHistory = firstUserIndex === -1 ? [] : history.slice(firstUserIndex);

    // Inicia chat com histórico
    const chat = model.startChat({
      history: validHistory,
    });

    // Envia última mensagem
    const lastMessage = messages[messages.length - 1];
    let result = await chat.sendMessage(lastMessage.text);
    let response = result.response;

    // Array para coletar todas as actions geradas
    const allActions: MessageAction[] = [];

    // Loop de Function Calling
    // Enquanto o modelo retornar function calls, executamos e enviamos resposta
    let iterationCount = 0;
    const MAX_ITERATIONS = 5; // Prevenir loops infinitos

    while (response.functionCalls() && response.functionCalls()!.length > 0 && iterationCount < MAX_ITERATIONS) {
      iterationCount++;
      const functionCalls = response.functionCalls()!;

      console.log(`[ChatShakyla] Iteração ${iterationCount}: ${functionCalls.length} function call(s)`);

      // Executa todas as function calls em paralelo
      const functionResponseParts = await Promise.all(
        functionCalls.map(async (fc) => {
          console.log(`[ChatShakyla] Chamando: ${fc.name}`, fc.args);

          const executionResult = await executeFunctionCall(
            fc.name,
            (fc.args || {}) as Record<string, unknown>,
            currentCart
          );

          // Coleta actions geradas
          if (executionResult.actions && executionResult.actions.length > 0) {
            allActions.push(...executionResult.actions);
            console.log(`[ChatShakyla] ${executionResult.actions.length} action(s) gerada(s) por ${fc.name}`);
          }

          // Retorna resposta da função no formato correto para o SDK
          // O SDK espera: { functionResponse: { name: string, response: object } }
          return {
            functionResponse: {
              name: fc.name,
              response: executionResult.success
                ? (executionResult.data as object)
                : ({ error: executionResult.error } as object)
            }
          };
        })
      );

      // Envia respostas das funções de volta ao modelo no formato correto
      // O SDK espera um array de parts dentro de uma mensagem
      result = await chat.sendMessage(functionResponseParts);
      response = result.response;
    }

    if (iterationCount >= MAX_ITERATIONS) {
      console.warn(`[ChatShakyla] Atingiu limite de ${MAX_ITERATIONS} iterações de function calling`);
    }

    // Texto final da resposta
    const finalText = response.text();

    console.log(`[ChatShakyla] Resposta final: ${finalText.substring(0, 100)}...`);
    console.log(`[ChatShakyla] Total de actions: ${allActions.length}`);

    return {
      text: finalText,
      actions: allActions.length > 0 ? allActions : undefined
    };

  } catch (error) {
    console.error("[ChatShakyla] Erro:", error);

    // Erro amigável para o usuário
    return {
      text: "Oops! Tive um probleminha técnico aqui. 😅 Pode tentar de novo? Prometo que vou caprichar!"
    };
  }
}
