"use client";

import { motion } from "framer-motion";
import { Star, Plus } from "lucide-react";
import Image from "next/image";
import { Product } from "@/src/types/product";

interface ProductCardProps {
    product: Product;
    index: number;
    onOpenModal: (product: Product) => void;
}

export default function ProductCard({ product, index, onOpenModal }: ProductCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            whileHover={{ y: -10 }}
            className="group relative"
            onClick={() => onOpenModal(product)}
        >
            {/* Glow Effect on Hover */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-magic-pink via-magic-purple to-magic-cyan rounded-[2.5rem] opacity-0 group-hover:opacity-100 blur transition duration-500" />

            <div className="relative glass p-4 rounded-[2.5rem] flex flex-col h-full border border-white/10 hover:bg-magic-blue/40 transition-colors cursor-pointer overflow-hidden">
                {/* Image Container */}
                {product.url_imagem && (
                    <div className="relative mb-5 aspect-[4/5] rounded-[2rem] overflow-hidden bg-white/5 border border-white/5">
                        <Image
                            src={product.url_imagem}
                            alt={product.nome}
                            width={400}
                            height={500}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                            unoptimized
                        />
                        {/* Category Badge on Image */}
                        <div className="absolute top-4 left-4 bg-magic-blue/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                            <span className="text-[10px] text-white font-bold uppercase tracking-wider">
                                {product.categoria}
                            </span>
                        </div>

                        {/* Price Overlay */}
                        <div className="absolute top-4 right-4 bg-magic-yellow text-magic-blue px-3 py-1 rounded-full font-display font-bold text-xs shadow-lg">
                            {product.preco}
                        </div>
                    </div>
                )}

                {/* Content */}
                <div className="flex flex-col flex-grow px-2">
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-magic-yellow transition-colors mb-2 leading-tight">
                        {product.nome}
                    </h3>

                    {product.descricao && (
                        <p className="text-white/40 text-[13px] leading-relaxed mb-6 flex-grow line-clamp-2 italic">
                            {product.descricao}
                        </p>
                    )}

                    {/* Footer Card */}
                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                        <div className="flex flex-col">
                            <div className="flex gap-0.5 mb-1">
                                {[1, 2, 3, 4, 5].map(s => (
                                    <Star key={s} className="w-3 h-3 fill-magic-yellow text-magic-yellow opacity-80" />
                                ))}
                            </div>
                            <span className="text-[10px] text-white/30 uppercase tracking-widest font-medium">Toque para ver</span>
                        </div>

                        <motion.div
                            whileHover={{ scale: 1.1, rotate: 90 }}
                            whileTap={{ scale: 0.9 }}
                            className="w-12 h-12 rounded-2xl bg-magic-pink text-white flex items-center justify-center shadow-[0_5px_15px_rgba(255,51,153,0.4)] group-hover:shadow-[0_8px_25px_rgba(255,51,153,0.6)] transition-all"
                        >
                            <Plus className="w-6 h-6 stroke-[3px]" />
                        </motion.div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
