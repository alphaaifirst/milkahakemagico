/**
 * Function Executors - Implementação das funções chamadas pelo Gemini
 *
 * Este módulo roteia e executa as funções (tools) chamadas pela IA,
 * converte os resultados em MessageActions para renderização A2UI,
 * e retorna dados estruturados para o chat.
 */

import { glowPOSService } from "./glowpos";
import type { CartItem } from "@/src/context/CartContext";
import type {
  MessageAction,
  ProductActionData,
  ProductListActionData,
  CartSummaryActionData,
  QuickActionsData,
  PaymentOptionsData
} from "@/src/types/chat.types";

/**
 * Argumentos genéricos de função (vêm do Gemini)
 */
type FunctionArgs = Record<string, unknown>;

/**
 * Resultado da execução de uma função
 */
export interface ExecutionResult {
  success: boolean;
  data?: unknown;               // Dados brutos da função
  error?: string;               // Mensagem de erro se falhou
  actions?: MessageAction[];    // Actions A2UI para renderizar no chat
}

/**
 * Executor principal que roteia chamadas de função
 *
 * @param functionName - Nome da função chamada pelo Gemini
 * @param args - Argumentos da função
 * @param currentCart - Estado atual do carrinho (para get_cart_summary)
 * @returns Resultado da execução com dados e actions
 */
export async function executeFunctionCall(
  functionName: string,
  args: FunctionArgs,
  currentCart: CartItem[]
): Promise<ExecutionResult> {
  try {
    console.log(`[FunctionExecutor] Executando: ${functionName}`, args);

    switch (functionName) {
      case "search_products":
        return await executeSearchProducts(args);

      case "get_product_details":
        return await executeGetProductDetails(args);

      case "get_categories":
        return await executeGetCategories();

      case "add_to_cart":
        return await executeAddToCart(args);

      case "get_cart_summary":
        return executeGetCartSummary(currentCart);

      case "checkout_order":
        return executeCheckoutOrder(args, currentCart);

      default:
        return {
          success: false,
          error: `Função desconhecida: ${functionName}`
        };
    }
  } catch (error) {
    console.error(`[FunctionExecutor] Erro ao executar ${functionName}:`, error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido"
    };
  }
}

/**
 * Executa busca de produtos
 */
async function executeSearchProducts(args: FunctionArgs): Promise<ExecutionResult> {
  const query = args.query as string | undefined;
  const categoria = args.categoria as string | undefined;
  const limite = (args.limite as number) || 5;

  console.log(`[SearchProducts] Query: "${query}", Categoria: "${categoria}", Limite: ${limite}`);

  const products = await glowPOSService.searchProducts({
    query,
    categoria,
    limite
  });

  if (products.length === 0) {
    return {
      success: true,
      data: { products: [], message: "Nenhum produto encontrado" },
      actions: [] // Sem actions, Shakyla vai avisar que não encontrou
    };
  }

  // Converte produtos para formato de action
  const productListData: ProductListActionData = {
    products: products.map(p => ({
      productId: p.id,
      name: p.nome,
      price: p.preco_base,
      image: p.url_imagem,
      description: p.descricao,
      category: p.categoria,
      sizes: p.tamanhos
    })),
    title: query
      ? `Encontrei ${products.length} produto${products.length > 1 ? 's' : ''} com "${query}"`
      : categoria
        ? `Produtos de ${categoria}`
        : "Nossos produtos"
  };

  return {
    success: true,
    data: { products }, // Encapsula array em objeto para o Gemini
    actions: [{
      type: "show_product_list",
      data: productListData
    }]
  };
}

/**
 * Executa obtenção de detalhes de um produto
 */
async function executeGetProductDetails(args: FunctionArgs): Promise<ExecutionResult> {
  const productId = args.product_id as string;

  if (!productId) {
    return {
      success: false,
      error: "product_id é obrigatório"
    };
  }

  console.log(`[GetProductDetails] ID: ${productId}`);

  const product = await glowPOSService.getProductDetails(productId);

  if (!product) {
    return {
      success: false,
      error: `Produto com ID "${productId}" não encontrado`
    };
  }

  const productData: ProductActionData = {
    productId: product.id,
    name: product.nome,
    price: product.preco_base,
    image: product.url_imagem,
    description: product.descricao,
    category: product.categoria,
    sizes: product.tamanhos
  };

  return {
    success: true,
    data: product,
    actions: [{
      type: "show_product",
      data: productData
    }]
  };
}

/**
 * Executa obtenção de categorias
 */
async function executeGetCategories(): Promise<ExecutionResult> {
  console.log(`[GetCategories] Buscando categorias disponíveis`);

  const categories = await glowPOSService.getCategories();

  // Converte categorias em Quick Actions
  const quickActionsData: QuickActionsData = {
    actions: categories.map(cat => ({
      id: cat.toLowerCase().replace(/\s+/g, "-"),
      label: cat,
      intent: `Ver produtos de ${cat}`
    }))
  };

  return {
    success: true,
    data: { categories }, // Encapsula array em objeto
    actions: [{
      type: "show_quick_actions",
      data: quickActionsData
    }]
  };
}

/**
 * Executa adição ao carrinho
 *
 * IMPORTANTE: Esta função NÃO adiciona ao carrinho diretamente (server-side),
 * mas retorna uma action que instrui o cliente a adicionar.
 */
async function executeAddToCart(args: FunctionArgs): Promise<ExecutionResult> {
  const productId = args.product_id as string;
  const quantity = (args.quantity as number) || 1;
  const sizeId = args.size_id as string | undefined;
  const observation = args.observation as string | undefined;

  if (!productId) {
    return {
      success: false,
      error: "product_id é obrigatório"
    };
  }

  console.log(`[AddToCart] Produto: ${productId}, Qtd: ${quantity}, Tamanho: ${sizeId || 'N/A'}`);

  // Valida se o produto existe
  const product = await glowPOSService.getProductDetails(productId);

  if (!product) {
    return {
      success: false,
      error: `Produto "${productId}" não encontrado`
    };
  }

  // Valida tamanho se especificado
  if (sizeId && product.tamanhos) {
    const validSize = product.tamanhos.find(s => s.id === sizeId);
    if (!validSize) {
      return {
        success: false,
        error: `Tamanho "${sizeId}" não disponível para este produto`
      };
    }
  }

  // Retorna instruction para o cliente adicionar
  // O ShakylaChat vai processar isso e chamar addToCart do CartContext
  return {
    success: true,
    data: {
      productId,
      productName: product.nome,
      quantity,
      sizeId,
      observation
    },
    actions: [{
      type: "add_to_cart_confirmation",
      data: {
        productId,
        productName: product.nome,
        quantity,
        sizeId,
        observation
      }
    }]
  };
}

/**
 * Executa obtenção do resumo do carrinho
 *
 * Esta função NÃO faz requisição à API, apenas processa o carrinho atual
 * que vem do cliente (CartContext).
 */
function executeGetCartSummary(currentCart: CartItem[]): ExecutionResult {
  console.log(`[GetCartSummary] ${currentCart.length} itens no carrinho`);

  if (currentCart.length === 0) {
    return {
      success: true,
      data: { items: [], total: 0 },
      actions: [] // Shakyla vai avisar que o carrinho está vazio
    };
  }

  const total = currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemCount = currentCart.reduce((sum, item) => sum + item.quantity, 0);

  const summaryData: CartSummaryActionData = {
    items: currentCart.map(item => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity,
      price: item.price
    })),
    total,
    itemCount
  };

  return {
    success: true,
    data: summaryData,
    actions: [{
      type: "show_cart_summary",
      data: summaryData
    }]
  };
}

/**
 * Helper para formatar preço em reais
 */
export function formatPrice(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

/**
 * Executa requisição de checkout / pagamento final
 */
function executeCheckoutOrder(args: FunctionArgs, currentCart: CartItem[]): ExecutionResult {
  console.log(`[CheckoutOrder] Solicitado pagamento via ${args.payment_method}. Itens no carrinho: ${currentCart.length}`);

  if (currentCart.length === 0) {
    return {
      success: false,
      error: "O carrinho está vazio. Não é possível finalizar o pedido."
    };
  }

  const paymentMethod = (args.payment_method as string) || 'carrinho_site';
  const deliveryType = (args.delivery_type as 'entrega' | 'retirada') || 'retirada';
  const customerInfo = (args.customer_info as string) || '';
  const total = currentCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Mocado: criar dados de pagamento baseados na escolha do cliente
  let cartao_url, pix_code;
  if (paymentMethod === "pix") {
    pix_code = "00020126480014br.gov.bcb.pix0114+55919999999990208MocKPiX5204000053039865405";
    // adicionar zero-padding do valor aleatório pra parecer real (ou colocar valor)
    pix_code += total.toFixed(2) + "5802BR5908Milks5911Magico6008Capanema62070503***6304E2D8";
  } else if (paymentMethod === "cartao_credito") {
    cartao_url = "https://sandbox.pagseguro.uol.com.br/checkout/mock_pagamento=" + Math.random().toString(36).substring(7);
  }

  const paymentData: PaymentOptionsData = {
    orderTotal: total,
    paymentMethod: paymentMethod as 'pix' | 'cartao_credito' | 'carrinho_site',
    deliveryType,
    customerInfo,
    pixCode: pix_code,
    checkoutLink: paymentMethod === 'cartao_credito' ? cartao_url : "https://delivery.yooga.app/milk-shake-magico/tabs/home"
  };

  return {
    success: true,
    data: paymentData,
    actions: [{
      type: "show_payment_options",
      data: paymentData
    }]
  };
}
