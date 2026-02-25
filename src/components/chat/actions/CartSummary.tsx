'use client';

import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { CartSummaryActionData } from '@/src/types/chat.types';

interface CartSummaryProps {
  data: CartSummaryActionData;
  onViewCart: () => void;
}

export default function CartSummary({ data, onViewCart }: CartSummaryProps) {
  if (data.items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 p-4 text-center"
      >
        <ShoppingBag className="w-12 h-12 mx-auto text-white/30 mb-2" />
        <p className="text-white/60 text-sm">Seu carrinho está vazio</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-gradient-to-br from-magic-pink/20 to-magic-purple/20 backdrop-blur-sm rounded-2xl border border-magic-pink/30 p-4 space-y-3"
    >
      <div className="flex items-center gap-2 text-white">
        <ShoppingBag size={16} className="text-magic-pink" />
        <h4 className="font-bold text-sm">Resumo do Carrinho</h4>
        {data.itemCount && (
          <span className="ml-auto text-xs text-white/60">
            {data.itemCount} {data.itemCount === 1 ? 'item' : 'itens'}
          </span>
        )}
      </div>

      <div className="space-y-2 max-h-40 overflow-y-auto scrollbar-hide">
        {data.items.map(item => (
          <div
            key={item.id}
            className="flex justify-between items-center text-xs bg-white/5 rounded-lg p-2"
          >
            <div className="text-white/80 flex-1">
              <span className="font-medium text-magic-yellow">{item.quantity}x</span>{' '}
              <span className="line-clamp-1">{item.name}</span>
            </div>
            <div className="text-magic-yellow font-bold ml-2 whitespace-nowrap">
              R$ {(item.price * item.quantity).toFixed(2)}
            </div>
          </div>
        ))}
      </div>

      <div className="pt-3 border-t border-white/20 flex justify-between items-center">
        <span className="text-white font-bold text-sm">Total</span>
        <span className="text-magic-yellow font-bold text-lg">
          R$ {data.total.toFixed(2)}
        </span>
      </div>

      <button
        onClick={onViewCart}
        className="w-full bg-magic-pink text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg"
      >
        Ver Carrinho Completo
        <ArrowRight size={16} />
      </button>
    </motion.div>
  );
}
