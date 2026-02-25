"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { Product, ProductSize } from "@/src/types/product";
import { useCart, CartItem } from "@/src/context/CartContext";

interface ProductModalProps {
    product: Product | null;
    isOpen: boolean;
    onClose: () => void;
}

const MILKSHAKE_SIZES: ProductSize[] = [
    { id: "250ml", name: "Copo 250ML", price: 12.00 },
    { id: "400ml", name: "Copo 400ML", price: 17.00 },
    { id: "500ml", name: "Copo 500ML", price: 22.00 },
    { id: "700ml", name: "Copo 700ML", price: 27.00 },
];

const ACAI_SIZES: ProductSize[] = [
    { id: "250ml", name: "Copo 250ML", price: 17.00 },
    { id: "400ml", name: "Copo 400ML", price: 22.00 },
    { id: "500ml", name: "Copo 500ML", price: 27.00 },
    { id: "700ml", name: "Copo 700ML", price: 32.00 },
];

const ACAI_FRUITS = ["MORANGO", "KIWI", "MANGA", "UVA", "BANANA"];
const ACAI_ADDONS = ["LEITE NINHO", "LEITE CONDENSADO", "CHOCOLATE TRUFADO", "NUTELLA", "GRANULADO COLORIDO"];

export default function ProductModal({ product, isOpen, onClose }: ProductModalProps) {
    const { addToCart } = useCart();

    const isAcaiMonteJeito = product?.nome.toLowerCase().includes("açai monte do seu jeito");

    const sizes = useMemo((): ProductSize[] => {
        if (!product) return [];

        const milkShakeCategories = ["Milk Shakes Mágicos", "Milk Shakes Enfeitiçados", "Famosinho"];
        const isMilkShake = milkShakeCategories.includes(product.categoria) || product.nome.toLowerCase().includes("milk shake");

        if (isAcaiMonteJeito) {
            return ACAI_SIZES;
        }

        if (isMilkShake) {
            return MILKSHAKE_SIZES;
        }

        const priceMatch = product.preco.match(/R\$\s*([\d,.]+)/);
        const price = priceMatch ? parseFloat(priceMatch[1].replace(',', '.')) : 0;

        return [{ id: "unico", name: "Tamanho Único", price }];
    }, [product, isAcaiMonteJeito]);

    const [selectedSize, setSelectedSize] = useState<ProductSize | null>(sizes[0] || null);
    const [quantity, setQuantity] = useState(1);
    const [observation, setObservation] = useState("");
    const [selectedFruit, setSelectedFruit] = useState<string | null>(null);
    const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);


    // Handle modal reset and body scroll
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
            // Reset state only when opening
            if (sizes.length > 0) {
                setSelectedSize(sizes[0]);
                setQuantity(1);
                setObservation("");
                setSelectedFruit(null);
                setSelectedAddOns([]);
            }
        } else {
            document.body.style.overflow = "unset";
        }

        return () => {
            document.body.style.overflow = "unset";
        };
        // We only want to reset when isOpen changes to true
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen]);

    if (!product) return null;

    const handleAddToCart = () => {
        if (!selectedSize) return;
        if (isAcaiMonteJeito && !selectedFruit) return;

        const cartItem: CartItem = {
            id: `${product.nome}-${selectedSize.id}-${selectedFruit || 'no-fruit'}-${selectedAddOns.join('-')}-${Date.now()}`,
            productId: product.nome,
            name: product.nome,
            price: selectedSize.price,
            quantity: quantity,
            image: product.url_imagem,
            size: selectedSize.name,
            observation: observation,
            fruit: selectedFruit || undefined,
            addOns: selectedAddOns.length > 0 ? selectedAddOns : undefined,
        };

        addToCart(cartItem);
        onClose();
    };

    const toggleAddOn = (addon: string) => {
        if (selectedAddOns.includes(addon)) {
            setSelectedAddOns(selectedAddOns.filter(a => a !== addon));
        } else if (selectedAddOns.length < 3) {
            setSelectedAddOns([...selectedAddOns, addon]);
        }
    };

    const totalPrice = selectedSize ? selectedSize.price * quantity : 0;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-magic-blue/80 backdrop-blur-md"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-2xl bg-gradient-to-br from-magic-blue to-magic-purple border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row h-full max-h-[85vh] md:h-[600px] md:max-h-[90vh]"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/40 transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        {/* Image Section */}
                        <div className="flex-shrink-0 md:w-1/2 relative h-48 md:h-full bg-white/5">
                            <Image
                                src={product.url_imagem}
                                alt={product.nome}
                                fill
                                className="object-cover"
                                unoptimized
                            />
                            {/* Subtle dark gradient only at the very bottom for mobile readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-magic-blue/60 via-transparent to-transparent md:hidden" />
                        </div>

                        {/* Details Section */}
                        <div className="flex-grow md:w-1/2 flex flex-col min-h-0 overflow-hidden">
                            {/* Header - Fixed */}
                            <div className="p-4 md:p-6 pb-2 md:pb-3">
                                <span className="text-magic-pink text-[10px] md:text-xs font-bold uppercase tracking-widest block mb-1">{product.categoria}</span>
                                <h2 className="text-lg md:text-2xl font-display font-bold text-white mb-1 md:mb-2 leading-tight">{product.nome}</h2>
                                <p className="text-white/60 text-[10px] md:text-sm leading-relaxed line-clamp-2">{product.descricao}</p>
                            </div>

                            {/* Scrollable Content (Sizes, Fruits, Addons, Observation) */}
                            <div className="flex-grow overflow-y-auto p-4 md:p-6 pt-0 md:pt-0 custom-scrollbar">
                                <div className="space-y-6">
                                    {/* Size Selection */}
                                    <div className="pt-2">
                                        <h3 className="text-white text-xs md:text-base font-bold mb-2 md:mb-3 flex items-center justify-between">
                                            <span>Escolha o Tamanho</span>
                                            <span className="text-[10px] text-magic-pink bg-magic-pink/10 px-2 py-0.5 rounded-full uppercase tracking-tighter">Obrigatório</span>
                                        </h3>
                                        <div className="grid grid-cols-1 gap-1.5 md:gap-2">
                                            {sizes.map((size) => (
                                                <button
                                                    key={size.id}
                                                    onClick={() => setSelectedSize(size)}
                                                    className={`flex items-center justify-between p-2.5 md:p-4 rounded-xl md:rounded-2xl border transition-all ${selectedSize?.id === size.id
                                                        ? "bg-magic-pink/20 border-magic-pink shadow-[0_0_15px_rgba(255,51,153,0.3)]"
                                                        : "bg-white/5 border-white/10 hover:bg-white/10"
                                                        }`}
                                                >
                                                    <span className={`text-xs md:text-base font-bold ${selectedSize?.id === size.id ? "text-white" : "text-white/70"}`}>
                                                        {size.name}
                                                    </span>
                                                    <span className="text-magic-yellow text-xs md:text-base font-bold">
                                                        {size.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                                    </span>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Açaí Steps: Fruits */}
                                    {isAcaiMonteJeito && (
                                        <div className="space-y-6">
                                            <div>
                                                <h3 className="text-white text-xs md:text-base font-bold mb-3 flex items-center justify-between">
                                                    <span>Você pode escolher uma fruta!</span>
                                                    <span className="text-[10px] text-magic-pink bg-magic-pink/10 px-2 py-0.5 rounded-full uppercase tracking-tighter">Obrigatório</span>
                                                </h3>
                                                <div className="flex flex-wrap gap-2">
                                                    {ACAI_FRUITS.map((fruit) => (
                                                        <button
                                                            key={fruit}
                                                            onClick={() => setSelectedFruit(fruit)}
                                                            className={`px-4 py-2 rounded-full border text-xs font-bold transition-all ${selectedFruit === fruit
                                                                ? "bg-magic-cyan/20 border-magic-cyan text-white shadow-[0_0_10px_rgba(0,212,255,0.3)]"
                                                                : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                                                                }`}
                                                        >
                                                            {fruit}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            <div>
                                                <h3 className="text-white text-xs md:text-base font-bold mb-3 flex items-center justify-between">
                                                    <span>Escolha até três adicionais!</span>
                                                    <span className="text-[10px] text-white/40 bg-white/5 px-2 py-0.5 rounded-full uppercase tracking-tighter">
                                                        {selectedAddOns.length}/3 Selecionados
                                                    </span>
                                                </h3>
                                                <div className="grid grid-cols-1 gap-2">
                                                    {ACAI_ADDONS.map((addon) => (
                                                        <button
                                                            key={addon}
                                                            onClick={() => toggleAddOn(addon)}
                                                            className={`flex items-center justify-between p-3 rounded-xl border transition-all ${selectedAddOns.includes(addon)
                                                                ? "bg-magic-yellow/20 border-magic-yellow text-white"
                                                                : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                                                                }`}
                                                        >
                                                            <span className="text-xs font-bold">{addon}</span>
                                                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${selectedAddOns.includes(addon) ? "bg-magic-yellow border-magic-yellow text-magic-blue" : "border-white/20"}`}>
                                                                {selectedAddOns.includes(addon) && <Plus className="w-3 h-3" />}
                                                            </div>
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Observation */}
                                    <div>
                                        <h3 className="text-white text-xs md:text-base font-bold mb-2">Observações</h3>
                                        <textarea
                                            value={observation}
                                            onChange={(e) => setObservation(e.target.value)}
                                            placeholder="Alguma restrição ou pedido especial?"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl md:rounded-2xl p-3 md:p-4 text-white text-[10px] md:text-sm placeholder:text-white/20 focus:outline-none focus:border-magic-pink transition-colors resize-none h-16 md:h-24"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Action Section - Fixed at Bottom */}
                            <div className="p-4 md:p-6 pt-3 md:pt-4 border-t border-white/10 space-y-3 md:space-y-4 bg-magic-blue/50 backdrop-blur-md flex-shrink-0">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3 md:gap-4 bg-white/5 rounded-full p-1.5 md:p-2 border border-white/10">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                                        >
                                            <Minus className="w-4 h-4 md:w-5 md:h-5" />
                                        </button>
                                        <span className="text-base md:text-xl font-bold w-4 md:w-6 text-center">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(quantity + 1)}
                                            className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors"
                                        >
                                            <Plus className="w-4 h-4 md:w-5 md:h-5" />
                                        </button>
                                    </div>

                                    <div className="text-right">
                                        <span className="text-white/50 text-[10px] md:text-xs block mb-0.5">Total do Pedido</span>
                                        <span className="text-lg md:text-2xl font-display font-bold text-magic-yellow">
                                            {totalPrice.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                        </span>
                                    </div>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleAddToCart}
                                    disabled={!selectedSize || (isAcaiMonteJeito && !selectedFruit)}
                                    className="w-full bg-magic-pink text-white py-3 md:py-4 rounded-xl md:rounded-2xl font-display font-bold text-sm md:text-lg flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(255,51,153,0.3)] disabled:opacity-50 disabled:cursor-not-allowed group"
                                >
                                    <ShoppingBag className="w-4 h-4 md:w-6 md:h-6 group-hover:animate-bounce" />
                                    Adicionar ao Carrinho
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
