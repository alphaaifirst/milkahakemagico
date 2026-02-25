'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/src/context/CartContext';

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const { cart, updateQuantity, removeFromCart, getCartTotal, getItemCount } = useCart();

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-magic-blue/95 glass border-l border-white/10 z-[120] flex flex-col shadow-2xl"
                    >
                        {/* Header */}
                        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-magic-blue">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-magic-pink/20 flex items-center justify-center text-magic-pink">
                                    <ShoppingBag size={20} />
                                </div>
                                <div>
                                    <h2 className="font-display font-bold text-xl text-white">Meu Carrinho</h2>
                                    <p className="text-white/40 text-xs uppercase tracking-widest">{getItemCount()} itens mágicos</p>
                                </div>
                            </div>
                            <button
                                onClick={onClose}
                                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-white transition-colors"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        {/* Items List */}
                        <div className="flex-grow overflow-y-auto p-6 space-y-6 scrollbar-hide">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-white/20">
                                        <ShoppingBag size={40} />
                                    </div>
                                    <div>
                                        <h3 className="font-display text-lg font-bold text-white">Carrinho Vazio</h3>
                                        <p className="text-white/40 text-sm">Parece que você ainda não adicionou nenhuma magia ao seu pedido.</p>
                                    </div>
                                    <button
                                        onClick={onClose}
                                        className="px-6 py-2 rounded-full border border-magic-pink text-magic-pink text-sm font-bold hover:bg-magic-pink hover:text-white transition-all"
                                    >
                                        Ver Cardápio
                                    </button>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex gap-4 group"
                                    >
                                        <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex-shrink-0">
                                            <Image src={item.image} alt={item.name} width={80} height={80} className="w-full h-full object-cover" unoptimized />
                                        </div>
                                        <div className="flex-grow">
                                            <div className="flex justify-between items-start mb-1">
                                                <h4 className="font-bold text-white text-sm line-clamp-1">{item.name}</h4>
                                                <span className="text-sm font-bold text-magic-yellow">R$ {(item.price * item.quantity).toFixed(2)}</span>
                                            </div>
                                            {item.size && <p className="text-white/40 text-[10px] uppercase tracking-wider mb-1">Tamanho: {item.size}</p>}
                                            {item.fruit && <p className="text-magic-cyan/60 text-[10px] uppercase tracking-wider mb-1">Fruta: {item.fruit}</p>}
                                            {item.addOns && item.addOns.length > 0 && (
                                                <p className="text-white/30 text-[9px] uppercase tracking-tight mb-2 line-clamp-1 italic">
                                                    +{item.addOns.join(', ')}
                                                </p>
                                            )}

                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center bg-white/10 rounded-lg p-1">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="w-6 h-6 rounded-md hover:bg-white/10 flex items-center justify-center text-white transition-colors"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="w-8 text-center text-sm font-bold text-white">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="w-6 h-6 rounded-md hover:bg-white/10 flex items-center justify-center text-white transition-colors"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                                <button
                                                    onClick={() => removeFromCart(item.id)}
                                                    className="text-white/20 hover:text-red-400 transition-colors p-1"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {cart.length > 0 && (
                            <div className="p-6 border-t border-white/10 bg-black/20 backdrop-blur-xl">
                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between text-sm text-white/60">
                                        <span>Subtotal</span>
                                        <span>R$ {getCartTotal().toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-white/60">
                                        <span>Taxa de Entrega</span>
                                        <span className="text-magic-cyan">Calculada no checkout</span>
                                    </div>
                                    <div className="h-px bg-white/5" />
                                    <div className="flex justify-between text-lg font-bold text-white">
                                        <span>Total</span>
                                        <span className="text-magic-yellow">R$ {getCartTotal().toFixed(2)}</span>
                                    </div>
                                </div>

                                <Link
                                    href="/checkout"
                                    onClick={onClose}
                                    className="w-full bg-magic-pink text-white py-4 rounded-2xl font-display font-extrabold text-lg flex items-center justify-center gap-3 shadow-xl shadow-magic-pink/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                                >
                                    Finalizar Pedido
                                    <ArrowRight size={20} />
                                </Link>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
