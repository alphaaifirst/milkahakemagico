'use client';

import {
  MessageAction,
  ProductActionData,
  ProductListActionData,
  CartSummaryActionData,
  QuickActionsData,
  PaymentOptionsData
} from '@/src/types/chat.types';
import ProductCard from './actions/ProductCard';
import ProductList from './actions/ProductList';
import CartSummary from './actions/CartSummary';
import QuickActions from './actions/QuickActions';
import PaymentOptions from './actions/PaymentOptions';

interface ActionRendererProps {
  actions: MessageAction[];
  onAddToCart: (productId: string, sizeId?: string) => void;
  onViewCart: () => void;
  onQuickAction: (intent: string) => void;
}

/**
 * ActionRenderer - Renderiza componentes A2UI baseados em MessageActions
 *
 * Este componente é responsável por converter as actions retornadas pelo
 * Gemini em componentes React interativos dentro do chat.
 */
export default function ActionRenderer({
  actions,
  onAddToCart,
  onViewCart,
  onQuickAction
}: ActionRendererProps) {
  if (!actions || actions.length === 0) {
    return null;
  }

  return (
    <div className="space-y-3 mt-3 w-full">
      {actions.map((action, index) => {
        try {
          switch (action.type) {
            case 'show_product':
              return (
                <ProductCard
                  key={`${action.type}-${index}`}
                  data={action.data as ProductActionData}
                  onAddToCart={onAddToCart}
                />
              );

            case 'show_product_list':
              return (
                <ProductList
                  key={`${action.type}-${index}`}
                  data={action.data as ProductListActionData}
                  onAddToCart={onAddToCart}
                />
              );

            case 'show_cart_summary':
              return (
                <CartSummary
                  key={`${action.type}-${index}`}
                  data={action.data as CartSummaryActionData}
                  onViewCart={onViewCart}
                />
              );

            case 'show_quick_actions':
              return (
                <QuickActions
                  key={`${action.type}-${index}`}
                  data={action.data as QuickActionsData}
                  onActionClick={onQuickAction}
                />
              );

            case 'show_payment_options':
              return (
                <PaymentOptions
                  key={`${action.type}-${index}`}
                  data={action.data as PaymentOptionsData}
                  onActionClick={onQuickAction}
                />
              );

            case 'add_to_cart_confirmation':
              // Esta action é processada pelo ShakylaChat diretamente
              // Não precisa renderizar nada
              return null;

            default:
              console.warn(`[ActionRenderer] Tipo de action desconhecido: ${action.type}`);
              return null;
          }
        } catch (error) {
          console.error(`[ActionRenderer] Erro ao renderizar action ${action.type}:`, error);
          return (
            <div
              key={`error-${index}`}
              className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-200 text-xs"
            >
              Erro ao renderizar componente. Tente novamente.
            </div>
          );
        }
      })}
    </div>
  );
}
