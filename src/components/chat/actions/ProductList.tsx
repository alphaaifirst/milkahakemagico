'use client';

import { motion } from 'framer-motion';
import { ProductListActionData } from '@/src/types/chat.types';
import ProductCard from './ProductCard';

interface ProductListProps {
  data: ProductListActionData;
  onAddToCart: (productId: string, sizeId?: string) => void;
}

export default function ProductList({ data, onAddToCart }: ProductListProps) {
  return (
    <div className="space-y-3 w-full">
      {data.title && (
        <div className="text-white">
          <h3 className="font-bold text-sm">{data.title}</h3>
          {data.subtitle && (
            <p className="text-white/60 text-xs mt-1">{data.subtitle}</p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 w-full">
        {data.products.map((product, index) => (
          <motion.div
            key={product.productId}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
          >
            <ProductCard data={product} onAddToCart={onAddToCart} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
