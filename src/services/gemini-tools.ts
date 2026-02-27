/**
 * Gemini Tools - Definição de ferramentas (Function Declarations) para o Google Generative AI
 *
 * Estas ferramentas permitem que o Gemini chame funções autonomamente durante a conversa,
 * transformando a Shakyla em um agente capaz de buscar produtos e manipular o carrinho.
 */

import { SchemaType } from "@google/generative-ai";

/**
 * Ferramentas disponíveis para a Shakyla
 */
export const SHAKYLA_TOOLS = [
  {
    name: "search_products",
    description: `Busca produtos no cardápio do Milk Shake Mágico por nome, sabor, ingrediente ou categoria.
Use esta ferramenta quando o cliente:
- Mencionar um sabor específico (ex: "chocolate", "morango", "ovomaltine")
- Perguntar sobre tipos de produtos (ex: "milk shakes", "sundaes", "açaí")
- Pedir recomendações ou sugestões
- Quiser ver o cardápio

Exemplos de uso:
- Cliente: "Quero um milk shake de chocolate" -> search_products({query: "chocolate"})
- Cliente: "O que tem de sundae?" -> search_products({categoria: "Sundae"})
- Cliente: "Me mostra o cardápio" -> search_products({limite: 10})`,
    parameters: {
      type: SchemaType.OBJECT,
      properties: {
        query: {
          type: SchemaType.STRING,
          description: "Termo de busca livre: nome do produto, sabor, ingrediente ou descrição. Ex: 'chocolate', 'ninho', 'morango'"
        },
        categoria: {
          type: SchemaType.STRING,
          description: "Filtra por categoria específica. Opções: 'Milk Shakes Mágicos', 'Milk Shakes Enfeitiçados', 'Sundae', 'Big Sundae', 'Remix Mágico', 'Açai Monte do Seu Jeito', etc."
        },
        limite: {
          type: SchemaType.NUMBER,
          description: "Número máximo de resultados a retornar. Padrão: 5. Use mais para mostrar mais opções."
        }
      },
      required: []
    }
  },
  {
    name: "get_product_details",
    description: `Obtém detalhes completos de um produto específico, incluindo tamanhos disponíveis e preços.
Use quando o cliente demonstrar interesse em um produto específico e você precisar de mais informações.

Exemplos:
- Cliente: "Quanto custa o milk shake de ovomaltine?" -> get_product_details({product_id: "..."})
- Cliente: "Esse tem tamanhos diferentes?" -> get_product_details({product_id: "..."})`,
    parameters: {
      type: SchemaType.OBJECT,
      properties: {
        product_id: {
          type: SchemaType.STRING,
          description: "ID único do produto obtido de search_products"
        }
      },
      required: ["product_id"]
    }
  },
  {
    name: "get_categories",
    description: `Lista todas as categorias de produtos disponíveis no cardápio.
Use quando o cliente perguntar:
- "O que vocês têm?"
- "Quais são as opções?"
- "Me mostra as categorias"

Retorna lista de categorias que podem ser usadas como Quick Actions para o usuário explorar.`,
    parameters: {
      type: SchemaType.OBJECT,
      properties: {},
      required: []
    }
  },
  {
    name: "add_to_cart",
    description: `Adiciona um produto ao carrinho do cliente.
IMPORTANTE: Use APENAS quando o cliente CONFIRMAR explicitamente que deseja adicionar o produto.

Sinais de confirmação:
- "Quero esse"
- "Pode adicionar"
- "Vou querer"
- "Me manda"
- "Coloca no carrinho"

NÃO use se o cliente apenas:
- Perguntar sobre o produto
- Pedir mais informações
- Estiver em dúvida

Exemplos corretos:
- Cliente: "Quero o milk shake de chocolate tamanho grande" -> add_to_cart({product_id: "...", quantity: 1, size_id: "g"})
- Cliente: "Pode adicionar 2 sundaes de morango" -> add_to_cart({product_id: "...", quantity: 2})`,
    parameters: {
      type: SchemaType.OBJECT,
      properties: {
        product_id: {
          type: SchemaType.STRING,
          description: "ID único do produto a adicionar"
        },
        quantity: {
          type: SchemaType.NUMBER,
          description: "Quantidade desejada. Padrão: 1"
        },
        size_id: {
          type: SchemaType.STRING,
          description: "ID do tamanho escolhido se o produto tiver tamanhos. Opções: 'p' (300ml), 'm' (500ml), 'g' (700ml)"
        },
        observation: {
          type: SchemaType.STRING,
          description: "Observações especiais do cliente: 'sem açúcar', 'extra calda', 'bem gelado', etc."
        }
      },
      required: ["product_id"]
    }
  },
  {
    name: "get_cart_summary",
    description: `Retorna resumo completo do carrinho atual com todos os itens, quantidades e total.
Use quando o cliente perguntar:
- "O que tem no meu carrinho?"
- "Quanto está dando?"
- "Qual o total?"
- "O que eu pedi?"

Retorna dados para renderizar um CartSummary visual no chat.`,
    parameters: {
      type: SchemaType.OBJECT,
      properties: {},
      required: []
    }
  },
  {
    name: "checkout_order",
    description: `Finaliza o pedido do cliente e exibe opções de pagamento.
Use APENAS quando o cliente confirmar que DE FATO finalizou de escolher tudo e quer pagar.

Sinais de confirmação:
- "Pode fechar"
- "Finalizar pedido"
- "Vou pagar"
- "É só isso"
- "Como eu pago?"

Exemplos:
- Cliente: "Vou querer só isso, pode fechar" -> checkout_order({payment_method: "carrinho_site", delivery_type: "...", customer_info: "..."})
- Cliente: "Como eu faço pra pagar no PIX?" -> checkout_order({payment_method: "pix", delivery_type: "...", customer_info: "..."})`,
    parameters: {
      type: SchemaType.OBJECT,
      properties: {
        payment_method: {
          type: SchemaType.STRING,
          description: "O método de pagamento desejado pelo cliente. Opções: 'pix', 'cartao_credito', 'carrinho_site'."
        },
        delivery_type: {
          type: SchemaType.STRING,
          description: "O tipo de entrega. Opções: 'entrega' ou 'retirada'. Obrigatório coletar antes do checkout."
        },
        customer_info: {
          type: SchemaType.STRING,
          description: "Se for retirada, deve conter APENAS O NOME do cliente. Se for entrega, deve conter no mínimo: NOME, TELEFONE e ENDEREÇO DE ENTREGA COMPLETO."
        }
      },
      required: ["payment_method", "delivery_type", "customer_info"]
    }
  }
];

/**
 * Type helper para extrair nomes das ferramentas
 */
export type ToolName = typeof SHAKYLA_TOOLS[number]["name"];

/**
 * Valida se um nome de função é válido
 */
export function isValidToolName(name: string): name is ToolName {
  return SHAKYLA_TOOLS.some(tool => tool.name === name);
}
