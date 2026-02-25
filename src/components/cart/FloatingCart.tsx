'use client';

import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/src/context/CartContext';
import CartDrawer from './CartDrawer';

export default function FloatingCart() {
    const [isOpen, setIsOpen] = useState(false);
    const { getItemCount } = useCart();
    const itemCount = getItemCount();

    return (
        <>
            <div className="fixed bottom-8 right-28 z-[100]">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsOpen(true)}
                    className="w-16 h-16 rounded-full shadow-2xl flex items-center justify-center bg-white text-magic-blue relative group"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-magic-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />
                    <ShoppingCart className="w-7 h-7" />

                    <AnimatePresence>
                        {itemCount > 0 && (
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0, opacity: 0 }}
                                className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-magic-pink text-white text-[10px] font-bold flex items-center justify-center border-2 border-white shadow-lg z-10"
                            >
                                {itemCount}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.button>
            </div>

            <CartDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
        </>
    );
}
