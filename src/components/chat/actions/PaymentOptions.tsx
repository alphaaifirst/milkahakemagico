import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PaymentOptionsData } from '@/src/types/chat.types';
import { CreditCard, QrCode, ExternalLink, Copy, CheckCircle2, ShoppingBag } from 'lucide-react';

interface PaymentOptionsProps {
    data: PaymentOptionsData;
    onActionClick: (intent: string) => void;
}

export default function PaymentOptions({ data, onActionClick }: PaymentOptionsProps) {
    const [copied, setCopied] = useState(false);
    const [showCardForm, setShowCardForm] = useState(false);
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    const handleCopyPix = () => {
        if (data.pixCode) {
            navigator.clipboard.writeText(data.pixCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleSimulatePayment = () => {
        setPaymentSuccess(true);
        setTimeout(() => {
            onActionClick("Pagamento finalizado com sucesso!");
        }, 1500);
    };

    const formattedTotal = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(data.orderTotal);

    return (
        <div className="w-full bg-white/10 border border-white/20 rounded-2xl p-4 overflow-hidden shadow-lg backdrop-blur-md">
            <div className="flex flex-col mb-4">
                <h3 className="text-white font-bold text-lg font-display">Resumo para Pagamento</h3>
                <p className="text-white/70 text-sm">Valor total do seu pedido: <span className="text-magic-yellow font-bold text-lg">{formattedTotal}</span></p>
            </div>

            <AnimatePresence mode="wait">
                {paymentSuccess ? (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex flex-col items-center justify-center p-6 bg-green-500/20 rounded-xl border border-green-500/30"
                    >
                        <CheckCircle2 className="w-12 h-12 text-green-400 mb-2" />
                        <h4 className="text-white font-bold text-center">Pagamento Confirmado!</h4>

                        {data.deliveryType === 'entrega' ? (
                            <div className="mt-3 bg-white/5 p-3 rounded-lg border border-white/10 text-xs text-left w-full max-w-sm">
                                <span className="text-white/60 block mb-1">A caminho:</span>
                                <p className="text-white/90 leading-relaxed font-mono whitespace-pre-wrap">{data.customerInfo || "Endereço fornecido"}</p>
                                <span className="text-green-300 block mt-2 text-center text-sm font-medium">Tempo estimado: 30 a 50 min ✨</span>
                            </div>
                        ) : data.deliveryType === 'retirada' ? (
                            <div className="mt-3 bg-white/5 p-3 rounded-lg border border-white/10 text-xs text-center w-full max-w-sm">
                                <span className="text-white/60 block mb-1">Separando para Retirada:</span>
                                <p className="text-white/90 font-bold">{data.customerInfo || "Confirmado!"}</p>
                                <span className="text-green-300 block mt-2 text-sm font-medium">Pronto em 15 min ✨</span>
                            </div>
                        ) : (
                            <p className="text-green-200/80 text-xs text-center mt-3">O seu pedido já está sendo preparado. ✨</p>
                        )}
                    </motion.div>
                ) : (
                    <motion.div
                        key="options"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-3"
                    >
                        {data.paymentMethod === 'pix' && (
                            <div className="flex flex-col gap-3">
                                <div className="bg-white/5 p-4 rounded-xl flex items-center justify-center">
                                    <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center shadow-inner relative overflow-hidden group">
                                        {/* MOCK DE QR CODE FALSO PRO PIX */}
                                        <QrCode className="w-24 h-24 text-black/80" />
                                        <div className="absolute inset-0 bg-magic-pink/10 group-hover:bg-transparent transition-colors" />
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <span className="text-xs text-white/50 px-1">Código PIX Copia e Cola:</span>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            readOnly
                                            value={data.pixCode || ""}
                                            className="flex-grow bg-black/30 border border-white/10 rounded-lg py-2 px-3 text-xs text-white/80 font-mono focus:outline-none"
                                        />
                                        <button
                                            onClick={handleCopyPix}
                                            className="p-2 bg-magic-pink text-white rounded-lg hover:bg-magic-purple transition-colors flex flex-col items-center justify-center min-w-[36px]"
                                            title="Copiar PIX"
                                        >
                                            {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-2 pt-2 border-t border-white/10">
                                    <button
                                        onClick={handleSimulatePayment}
                                        className="w-full py-2 bg-white/10 hover:bg-green-500/30 text-white text-sm rounded-lg transition-colors border border-green-500/30"
                                    >
                                        Simular Pagamento Pago
                                    </button>
                                </div>
                            </div>
                        )}

                        {data.paymentMethod === 'cartao_credito' && (
                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={() => setShowCardForm(!showCardForm)}
                                    className="w-full py-3 px-4 bg-gradient-to-r from-purple-600/40 to-blue-600/40 hover:from-purple-600/60 hover:to-blue-600/60 text-white rounded-xl flex items-center justify-between transition-all border border-purple-500/30"
                                >
                                    <span className="flex items-center gap-2 font-medium">
                                        <CreditCard className="w-5 h-5" />
                                        Pagar com Cartão
                                    </span>
                                    <ExternalLink className="w-4 h-4 opacity-50" />
                                </button>

                                <AnimatePresence>
                                    {showCardForm && (
                                        <motion.div
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="bg-black/30 p-4 rounded-xl border border-white/10 flex flex-col gap-3">
                                                <div className="w-full h-8 bg-white/5 rounded-md animate-pulse" />
                                                <div className="flex gap-2">
                                                    <div className="w-2/3 h-8 bg-white/5 rounded-md animate-pulse" />
                                                    <div className="w-1/3 h-8 bg-white/5 rounded-md animate-pulse" />
                                                </div>
                                                <button
                                                    onClick={handleSimulatePayment}
                                                    className="w-full py-2 mt-2 bg-magic-pink hover:bg-magic-purple text-white text-sm font-bold rounded-lg transition-all"
                                                >
                                                    Finalizar Mock
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {data.checkoutLink && (
                                    <a
                                        href={data.checkoutLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-center text-xs text-white/50 hover:text-white underline"
                                    >
                                        Abrir PagSeguro falso em nova aba
                                    </a>
                                )}
                            </div>
                        )}

                        {data.paymentMethod === 'carrinho_site' && (
                            <div className="flex flex-col gap-3 items-center text-center p-2">
                                <ShoppingBag className="w-12 h-12 text-magic-pink mb-2" />
                                <p className="text-white/80 text-sm">Seu pedido já está no carrinho da loja virtual!</p>
                                <a
                                    href={data.checkoutLink || "https://delivery.yooga.app/milk-shake-magico/tabs/home"}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-2 w-full py-3 bg-magic-yellow hover:bg-yellow-400 text-black font-bold rounded-xl flex items-center justify-center gap-2 transition-colors"
                                >
                                    Ir para o Carrinho <ExternalLink className="w-4 h-4" />
                                </a>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
