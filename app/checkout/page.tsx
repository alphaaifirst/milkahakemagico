'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ArrowLeft,
    MapPin,
    CreditCard,
    CheckCircle2,
    ShoppingBag,
    Truck,
    Store,
    ChevronRight,
    Loader2
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/src/context/CartContext';
import { glowPOSService } from '@/src/services/glowpos';

type Step = 'cart' | 'shipping' | 'payment' | 'success';
type TipoEntrega = 'delivery' | 'retirada';
type FormaPagamento = 'pix' | 'cartao';

export default function CheckoutPage() {
    const { cart, getCartTotal, clearCart } = useCart();
    const [step, setStep] = useState<Step>('shipping');
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        nome: '',
        telefone: '',
        tipoEntrega: 'delivery' as TipoEntrega,
        cep: '',
        rua: '',
        numero: '',
        bairro: '',
        cidade: 'Capanema',
        formaPagamento: 'pix' as FormaPagamento
    });

    const total = getCartTotal();
    const shippingFee = formData.tipoEntrega === 'delivery' ? 5 : 0;
    const finalTotal = total + shippingFee;

    const handleNext = () => {
        if (step === 'shipping') setStep('payment');
    };

    const handleFinish = async () => {
        setLoading(true);
        // Simular processamento
        await new Promise(resolve => setTimeout(resolve, 2000));

        try {
            // Simular criação de pedido no GlowPOS
            await glowPOSService.createOrder({
                cliente: { nome: formData.nome, telefone: formData.telefone },
                itens: cart.map(i => ({
                    produto_id: i.productId,
                    nome: i.name,
                    quantidade: i.quantity,
                    preco_unitario: i.price
                })),
                tipo_entrega: formData.tipoEntrega,
                pagamento: {
                    forma: formData.formaPagamento,
                    valor_total: finalTotal,
                    taxa_entrega: shippingFee
                },
                status: 'recebido'
            });

            setStep('success');
            clearCart();
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0 && step !== 'success') {
        return (
            <div className="min-h-screen bg-magic-blue flex flex-col items-center justify-center p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 text-white/20">
                    <ShoppingBag size={40} />
                </div>
                <h1 className="font-display text-2xl font-bold mb-2">Seu carrinho está vazio</h1>
                <p className="text-white/40 mb-8 max-w-xs">Adicione algumas delícias mágicas antes de finalizar seu pedido.</p>
                <Link href="/" className="bg-magic-pink text-white px-8 py-3 rounded-full font-bold">
                    Voltar ao Cardápio
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-magic-blue text-white selection:bg-magic-pink p-4 md:p-8">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-12">
                    <Link href="/" className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
                        <ArrowLeft size={20} />
                        <span className="font-bold">Voltar</span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-magic-pink rounded-lg flex items-center justify-center">
                            <Image src="https://cdn-production.yooga.com.br/60c0635474ff595463ecf6f3de6b653c.png" width={24} height={24} className="object-contain" alt="Logo" unoptimized />
                        </div>
                        <span className="font-display font-bold text-lg">Checkout <span className="text-magic-yellow">Mágico</span></span>
                    </div>
                    <div className="w-10" /> {/* Spacer */}
                </div>

                {/* Progress Bar */}
                {step !== 'success' && (
                    <div className="flex items-center justify-center mb-12 gap-4">
                        <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-magic-pink' : 'text-white/40'}`}>
                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold ${step === 'shipping' ? 'border-magic-pink bg-magic-pink/10' : 'border-white/10'}`}>1</div>
                            <span className="text-xs font-bold uppercase tracking-widest hidden md:block">Entrega</span>
                        </div>
                        <div className="w-12 h-px bg-white/10" />
                        <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-magic-pink' : 'text-white/40'}`}>
                            <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold ${step === 'payment' ? 'border-magic-pink bg-magic-pink/10' : 'border-white/10'}`}>2</div>
                            <span className="text-xs font-bold uppercase tracking-widest hidden md:block">Pagamento</span>
                        </div>
                    </div>
                )}

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        <AnimatePresence mode="wait">
                            {step === 'shipping' && (
                                <motion.div
                                    key="shipping"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="glass p-8 rounded-[2rem] border border-white/10"
                                >
                                    <h2 className="text-2xl font-display font-bold mb-8 flex items-center gap-3">
                                        <MapPin className="text-magic-pink" />
                                        Onde entregamos a magia?
                                    </h2>

                                    <div className="grid md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Nome Completo</label>
                                            <input
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-magic-pink transition-colors"
                                                placeholder="Ex: Wagner Silva"
                                                value={formData.nome}
                                                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Telefone WhatsApp</label>
                                            <input
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-magic-pink transition-colors"
                                                placeholder="(91) 9...."
                                                value={formData.telefone}
                                                onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="mt-8 flex gap-4">
                                        <button
                                            onClick={() => setFormData({ ...formData, tipoEntrega: 'delivery' })}
                                            className={`flex-1 p-4 rounded-2xl border-2 flex items-center gap-3 transition-all ${formData.tipoEntrega === 'delivery' ? 'border-magic-pink bg-magic-pink/10' : 'border-white/10 bg-white/5 opacity-50'}`}
                                        >
                                            <Truck />
                                            <div className="text-left">
                                                <div className="font-bold text-sm">Delivery</div>
                                                <div className="text-[10px] text-white/40">Receba em casa (+R$ 5,00)</div>
                                            </div>
                                        </button>
                                        <button
                                            onClick={() => setFormData({ ...formData, tipoEntrega: 'retirada' })}
                                            className={`flex-1 p-4 rounded-2xl border-2 flex items-center gap-3 transition-all ${formData.tipoEntrega === 'retirada' ? 'border-magic-yellow bg-magic-yellow/10' : 'border-white/10 bg-white/5 opacity-50'}`}
                                        >
                                            <Store />
                                            <div className="text-left">
                                                <div className="font-bold text-sm">Retirada</div>
                                                <div className="text-[10px] text-white/40">Busque na loja (Grátis)</div>
                                            </div>
                                        </button>
                                    </div>

                                    {formData.tipoEntrega === 'delivery' && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            className="mt-8 grid md:grid-cols-3 gap-4"
                                        >
                                            <div className="md:col-span-2 space-y-2">
                                                <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Rua / Logradouro</label>
                                                <input
                                                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-magic-pink transition-colors"
                                                    placeholder="Ex: Rua 3 de Maio"
                                                    value={formData.rua}
                                                    onChange={(e) => setFormData({ ...formData, rua: e.target.value })}
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Número</label>
                                                <input
                                                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-magic-pink transition-colors"
                                                    placeholder="Ex: 123"
                                                    value={formData.numero}
                                                    onChange={(e) => setFormData({ ...formData, numero: e.target.value })}
                                                />
                                            </div>
                                        </motion.div>
                                    )}

                                    <button
                                        onClick={handleNext}
                                        disabled={!formData.nome || !formData.telefone}
                                        className="w-full mt-10 bg-magic-pink text-white py-5 rounded-2xl font-display font-extrabold text-xl flex items-center justify-center gap-3 shadow-xl shadow-magic-pink/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100"
                                    >
                                        Próximo Passo
                                        <ChevronRight />
                                    </button>
                                </motion.div>
                            )}

                            {step === 'payment' && (
                                <motion.div
                                    key="payment"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    className="glass p-8 rounded-[2rem] border border-white/10"
                                >
                                    <h2 className="text-2xl font-display font-bold mb-8 flex items-center gap-3">
                                        <CreditCard className="text-magic-pink" />
                                        Como prefere pagar?
                                    </h2>

                                    <div className="space-y-4">
                                        <button
                                            onClick={() => setFormData({ ...formData, formaPagamento: 'pix' })}
                                            className={`w-full p-6 rounded-3xl border-2 flex items-center justify-between transition-all ${formData.formaPagamento === 'pix' ? 'border-magic-cyan bg-magic-cyan/10' : 'border-white/10 bg-white/5 opacity-50'}`}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-magic-cyan/20 flex items-center justify-center text-magic-cyan">
                                                    <span className="font-bold">PIX</span>
                                                </div>
                                                <div className="text-left">
                                                    <div className="font-bold">Pix (Pagamento Imediato)</div>
                                                    <div className="text-xs text-white/40">Aprovação instantânea</div>
                                                </div>
                                            </div>
                                            {formData.formaPagamento === 'pix' && <CheckCircle2 className="text-magic-cyan" />}
                                        </button>

                                        <button
                                            onClick={() => setFormData({ ...formData, formaPagamento: 'cartao' })}
                                            className={`w-full p-6 rounded-3xl border-2 flex items-center justify-between transition-all ${formData.formaPagamento === 'cartao' ? 'border-magic-pink bg-magic-pink/10' : 'border-white/10 bg-white/5 opacity-50'}`}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-xl bg-magic-pink/20 flex items-center justify-center text-magic-pink">
                                                    <CreditCard size={24} />
                                                </div>
                                                <div className="text-left">
                                                    <div className="font-bold">Cartão (Débito ou Crédito)</div>
                                                    <div className="text-xs text-white/40">Link de pagamento em breve</div>
                                                </div>
                                            </div>
                                            {formData.formaPagamento === 'cartao' && <CheckCircle2 className="text-magic-pink" />}
                                        </button>
                                    </div>

                                    <button
                                        onClick={handleFinish}
                                        disabled={loading}
                                        className="w-full mt-10 bg-magic-pink text-white py-5 rounded-2xl font-display font-extrabold text-xl flex items-center justify-center gap-3 shadow-xl shadow-magic-pink/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100"
                                    >
                                        {loading ? <Loader2 className="animate-spin" /> : <><Sparkles /> Finalizar Pedido Mágico</>}
                                    </button>

                                    <button
                                        onClick={() => setStep('shipping')}
                                        className="w-full mt-4 text-white/40 text-sm font-bold hover:text-white transition-colors"
                                    >
                                        Alterar endereço ou dados
                                    </button>
                                </motion.div>
                            )}

                            {step === 'success' && (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="glass p-12 rounded-[3rem] border border-white/10 text-center space-y-8 overflow-hidden relative"
                                >
                                    <div className="absolute top-0 left-0 w-full h-2 bg-magic-yellow" />

                                    <div className="relative">
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ type: 'spring', delay: 0.2 }}
                                            className="w-24 h-24 rounded-full bg-magic-yellow/20 flex items-center justify-center mx-auto text-magic-yellow"
                                        >
                                            <CheckCircle2 size={60} />
                                        </motion.div>
                                        <motion.div
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                            className="absolute inset-0 bg-magic-yellow/10 blur-3xl rounded-full"
                                        />
                                    </div>

                                    <div>
                                        <h2 className="text-4xl font-display font-bold mb-4">Pedido Confirmado!</h2>
                                        <p className="text-white/60 text-lg">
                                            Que maravilha! Seu pedido já está sendo preparado com muito carinho e será entregue em breve.
                                        </p>
                                    </div>

                                    <div className="bg-white/5 p-6 rounded-3xl border border-white/10 text-left space-y-4">
                                        <div className="flex justify-between">
                                            <span className="text-white/40 text-xs">Pedido N#</span>
                                            <span className="font-bold text-xs uppercase tracking-widest">PED_{Math.floor(Math.random() * 10000)}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-white/40 text-xs">Previsão</span>
                                            <span className="font-bold text-xs text-magic-cyan uppercase tracking-widest">15 - 30 MINUTOS</span>
                                        </div>
                                    </div>

                                    <Link
                                        href="/"
                                        className="block w-full bg-white text-magic-blue py-5 rounded-2xl font-display font-extrabold text-xl shadow-2xl hover:bg-magic-yellow transition-all"
                                    >
                                        Voltar para o Início
                                    </Link>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Sidebar Summary */}
                    {step !== 'success' && (
                        <div className="space-y-6">
                            <div className="glass p-6 rounded-[2rem] border border-white/10 sticky top-24">
                                <h3 className="font-display font-bold text-lg mb-6">Resumo do Pedido</h3>

                                <div className="space-y-4 mb-8 max-h-[300px] overflow-y-auto pr-2 scrollbar-hide">
                                    {cart.map((item) => (
                                        <div key={item.id} className="flex gap-3">
                                            <div className="w-12 h-12 rounded-xl border border-white/10 overflow-hidden flex-shrink-0">
                                                <Image src={item.image} width={48} height={48} className="w-full h-full object-cover" alt={item.name} unoptimized />
                                            </div>
                                            <div className="flex-grow min-w-0">
                                                <div className="text-sm font-bold truncate">{item.name}</div>
                                                <div className="text-[10px] text-white/40">{item.quantity}x • R$ {item.price.toFixed(2)}</div>
                                            </div>
                                            <div className="text-sm font-bold text-magic-yellow self-center">
                                                R$ {(item.price * item.quantity).toFixed(2)}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-3 pt-6 border-t border-white/10">
                                    <div className="flex justify-between text-sm text-white/40">
                                        <span>Subtotal</span>
                                        <span>R$ {total.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-white/40">
                                        <span>Taxa de Entrega</span>
                                        <span className="text-magic-cyan">{formData.tipoEntrega === 'delivery' ? 'R$ 5,00' : 'Grátis'}</span>
                                    </div>
                                    <div className="flex justify-between text-xl font-display font-bold text-white pt-2">
                                        <span>Total</span>
                                        <span className="text-magic-yellow">R$ {finalTotal.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Background Magic */}
            <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-magic-pink/10 blur-[120px] rounded-full" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-magic-cyan/10 blur-[120px] rounded-full" />
            </div>
        </div>
    );
}

function Sparkles() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
            <path d="M5 3v4" />
            <path d="M19 17v4" />
            <path d="M3 5h4" />
            <path d="M17 19h4" />
        </svg>
    );
}
