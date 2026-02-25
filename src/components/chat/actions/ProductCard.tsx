'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ShoppingBag } from 'lucide-react';
import { ProductActionData } from '@/src/types/chat.types';
import { useState } from 'react';

interface ProductCardProps {
  data: ProductActionData;
  onAddToCart: (productId: string, sizeId?: string) => void;
}

export default function ProductCard({ data, onAddToCart }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    data.sizes?.[0]?.id
  );

  const currentPrice = data.sizes
    ? data.sizes.find(s => s.id === selectedSize)?.preco || data.price
    : data.price;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 overflow-hidden hover:border-magic-pink/50 transition-all"
    >
      {/* Image */}
      <div className="relative h-40 w-full bg-white/5">
        <Image
          src={data.image}
          alt={data.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          unoptimized
        />
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h4 className="font-bold text-white text-sm line-clamp-2">{data.name}</h4>
          <p className="text-white/50 text-[10px] uppercase tracking-wider mt-1">
            {data.category}
          </p>
        </div>

        {data.description && (
          <p className="text-white/70 text-xs line-clamp-2 leading-relaxed">
            {data.description}
          </p>
        )}

        {/* Size Selector */}
        {data.sizes && data.sizes.length > 0 && (
          <div className="space-y-2">
            <p className="text-white/60 text-[10px] uppercase tracking-wider">
              Escolha o tamanho:
            </p>
            <div className="flex gap-2">
              {data.sizes.map(size => (
                <button
                  key={size.id}
                  onClick={() => setSelectedSize(size.id)}
                  className={`flex-1 py-2 px-2 rounded-lg text-xs font-bold transition-all ${
                    selectedSize === size.id
                      ? 'bg-magic-pink text-white shadow-lg'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                  }`}
                >
                  <div>{size.nome}</div>
                  <div className="text-[10px] opacity-90">R$ {size.preco.toFixed(2)}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Price and Action */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div>
            <span className="text-magic-yellow font-bold text-lg">
              R$ {currentPrice.toFixed(2)}
            </span>
          </div>
          <button
            onClick={() => onAddToCart(data.productId, selectedSize)}
            className="bg-magic-pink text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-lg"
          >
            <ShoppingBag size={14} />
            Adicionar
          </button>
        </div>
      </div>
    </motion.div>
  );
}
