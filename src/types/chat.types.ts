// Types para o sistema de Interfaces Generativas (A2UI) da Shakyla
// Suporta componentes React dinâmicos renderizados dentro do chat

/**
 * Roles de mensagem no chat
 */
export type MessageRole = "user" | "model";

/**
 * Mensagem base com texto
 */
export interface BaseMessage {
  role: MessageRole;
  text: string;
  timestamp?: number;
}

/**
 * Tipos de ações que podem ser renderizadas como componentes no chat
 */
export type ActionType =
  | "show_product"           // Card individual de produto com detalhes
  | "show_product_list"      // Lista/Grid de produtos
  | "show_cart_summary"      // Resumo visual do carrinho
  | "show_quick_actions"     // Botões de ação rápida
  | "show_size_selector"     // Seletor de tamanho (standalone)
  | "show_payment_options"   // Opções de pagamento para finalizar no chat
  | "add_to_cart_confirmation"; // Confirmação de adição ao carrinho

/**
 * Dados para exibir um produto individual
 */
export interface ProductActionData {
  productId: string;
  name: string;
  price: number;             // Preço base em número
  image: string;
  description: string;
  category: string;
  sizes?: {
    id: string;
    nome: string;
    preco: number;
  }[];
}

/**
 * Dados para exibir uma lista de produtos
 */
export interface ProductListActionData {
  products: ProductActionData[];
  title?: string;            // Ex: "Resultados para 'chocolate'"
  subtitle?: string;         // Texto adicional
}

/**
 * Dados para exibir resumo do carrinho
 */
export interface CartSummaryActionData {
  items: {
    id: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  total: number;
  itemCount?: number;        // Total de itens (soma das quantidades)
}

/**
 * Dados para botões de ação rápida
 */
export interface QuickActionsData {
  actions: {
    id: string;
    label: string;           // Texto do botão
    intent: string;          // O que será enviado quando clicar
  }[];
}

/**
 * Dados para seletor de tamanho standalone
 */
export interface SizeSelectorData {
  productId: string;
  productName: string;
  sizes: {
    id: string;
    nome: string;
    preco: number;
  }[];
}

/**
 * Dados para confirmação de adição ao carrinho
 */
export interface AddToCartConfirmationData {
  productId: string;
  productName: string;
  quantity: number;
  sizeId?: string;
  observation?: string;
}

/**
 * Dados para exibir opções de pagamento no chat
 */
export interface PaymentOptionsData {
  orderTotal: number;
  paymentMethod: 'pix' | 'cartao_credito' | 'carrinho_site';
  deliveryType?: 'entrega' | 'retirada';
  customerInfo?: string;
  checkoutLink?: string; // Link para finalizar compras pelo site ou pagseguro mockado
  pixCode?: string;      // PIX Copia e Cola mockado
}

/**
 * Union type para todos os tipos de dados de ação
 */
export type ActionData =
  | ProductActionData
  | ProductListActionData
  | CartSummaryActionData
  | QuickActionsData
  | SizeSelectorData
  | PaymentOptionsData
  | AddToCartConfirmationData;

/**
 * Estrutura completa de uma Action que será renderizada
 */
export interface MessageAction {
  type: ActionType;
  data: ActionData;
}

/**
 * Mensagem estendida com suporte a actions (componentes dinâmicos)
 */
export interface EnhancedMessage extends BaseMessage {
  actions?: MessageAction[];
}

/**
 * Metadados de chamada de função (para debugging)
 */
export interface FunctionCallMetadata {
  functionName: string;
  args: Record<string, unknown>;
  result?: unknown;
  error?: string;
  timestamp?: number;
}

/**
 * Mensagem com metadados completos (usado para logging e debug)
 */
export interface MessageWithMetadata extends EnhancedMessage {
  metadata?: {
    functionCalls?: FunctionCallMetadata[];
    latencyMs?: number;
    model?: string;
  };
}

/**
 * Type guard para verificar se uma action é ProductActionData
 */
export function isProductAction(action: MessageAction): action is MessageAction & { data: ProductActionData } {
  return action.type === "show_product";
}

/**
 * Type guard para verificar se uma action é ProductListActionData
 */
export function isProductListAction(action: MessageAction): action is MessageAction & { data: ProductListActionData } {
  return action.type === "show_product_list";
}

/**
 * Type guard para verificar se uma action é CartSummaryActionData
 */
export function isCartSummaryAction(action: MessageAction): action is MessageAction & { data: CartSummaryActionData } {
  return action.type === "show_cart_summary";
}

/**
 * Type guard para verificar se uma action é QuickActionsData
 */
export function isQuickActionsAction(action: MessageAction): action is MessageAction & { data: QuickActionsData } {
  return action.type === "show_quick_actions";
}

/**
 * Type guard para verificar se uma action é PaymentOptionsData
 */
export function isPaymentOptionsAction(action: MessageAction): action is MessageAction & { data: PaymentOptionsData } {
  return action.type === "show_payment_options";
}
