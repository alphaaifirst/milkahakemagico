"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Send,
  ShoppingBag
} from "lucide-react";
import { chatShakyla } from "@/app/actions/chat";
import Markdown from "react-markdown";
import { useCart } from "@/src/context/CartContext";
import type { EnhancedMessage, AddToCartConfirmationData } from "@/src/types/chat.types";
import ActionRenderer from "@/src/components/chat/ActionRenderer";
import { getProductById } from "@/src/utils/menu-normalizer";
import ShakylaIcon from "@/src/components/chat/ShakylaIcon";

// Mensagem de boas-vindas inicial (não enviada para a API)
const WELCOME_MESSAGE: EnhancedMessage = {
  role: "model",
  text: "Olá! Seja bem-vindo ao Milk Shake Mágico. Eu sou a Shakyla, sua assistente virtual e vendedora. ✨\n\nComo posso deixar seu dia mais doce hoje? Posso te mostrar nossos sabores especiais!"
};

export default function ShakylaChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<EnhancedMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Hook do carrinho
  const { cart, addToCart, clearCart } = useCart();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Handler para adicionar produto ao carrinho via action
  const handleAddToCart = async (productId: string, sizeId?: string) => {
    const product = getProductById(productId);
    if (!product) {
      console.error(`Produto ${productId} não encontrado`);
      return;
    }

    const price = sizeId
      ? product.tamanhos?.find(s => s.id === sizeId)?.preco || product.preco_base
      : product.preco_base;

    const sizeName = sizeId
      ? product.tamanhos?.find(s => s.id === sizeId)?.nome
      : undefined;

    addToCart({
      id: `${productId}-${sizeId || 'default'}-${Date.now()}`,
      productId: product.id,
      name: product.nome,
      price,
      quantity: 1,
      image: product.url_imagem,
      size: sizeName
    });

    console.log(`[ShakylaChat] Produto adicionado: ${product.nome} ${sizeName || ''}`);
  };

  // Handler para quick actions (botões de categoria, etc) ou intents ocultos
  const handleQuickAction = (intent: string) => {
    // Especial: se for confirmação secreta de pagamento concluído
    if (intent === "Pagamento finalizado com sucesso!") {
      clearCart();
    }

    setInput(intent);
    // Dispara envio automaticamente após um pequeno delay
    setTimeout(() => {
      const sendButton = document.querySelector('[data-send-button]') as HTMLButtonElement;
      if (sendButton) sendButton.click();
    }, 100);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    const newMessages: EnhancedMessage[] = [
      ...messages,
      { role: "user", text: userMessage }
    ];

    setInput("");
    setMessages(newMessages);
    setIsLoading(true);

    try {
      // Serializa carrinho para enviar ao servidor (vazio se acabou de pagar por via das duvidas)
      const isPaymentSuccess = userMessage === "Pagamento finalizado com sucesso!";
      const cartData = isPaymentSuccess ? "[]" : JSON.stringify(cart);

      // Converte para formato simples para o server action
      const simpleMessages = newMessages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const response = await chatShakyla(simpleMessages, cartData);

      const aiMessage: EnhancedMessage = {
        role: "model",
        text: response.text,
        actions: response.actions
      };

      setMessages(prev => [...prev, aiMessage]);

      // Processa actions automaticamente
      if (response.actions) {
        for (const action of response.actions) {
          if (action.type === 'add_to_cart_confirmation') {
            const data = action.data as AddToCartConfirmationData;
            await handleAddToCart(data.productId, data.sizeId);
          }
        }
      }

      // Se a resposta da IA agradecer o pagamento e tiver contido sucesso (hack rapido via texto da modelo)
      if (response.text.toLowerCase().includes("preparando") && response.text.toLowerCase().includes("pagamento")) {
        // Opcionalmente podemos limpar aqui tb, mas já limpamos no `handleQuickAction`
        // clearCart();
      }

    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [
        ...prev,
        {
          role: "model",
          text: "Desculpe, tive um problema ao processar sua mensagem. 😅 Poderia tentar novamente?"
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-[350px] md:w-[400px] h-[550px] glass rounded-[2rem] shadow-2xl flex flex-col overflow-hidden border border-white/10"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-magic-pink to-magic-purple p-6 flex items-center justify-between shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center border-2 border-white/50 overflow-hidden group">
                  <ShakylaIcon className="w-10 h-10 group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-lg leading-none">Shakyla</h3>
                  <span className="text-white/70 text-xs flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Online e Pronta para Vender
                  </span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-grow overflow-y-auto p-6 space-y-4 scrollbar-hide">
              {/* Sempre exibir mensagem de boas-vindas primeiro */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex justify-start"
              >
                <div className="max-w-[85%] p-4 rounded-2xl text-sm bg-white/10 text-white rounded-tl-none border border-white/5">
                  <div className="markdown-body">
                    <Markdown>{WELCOME_MESSAGE.text}</Markdown>
                  </div>
                </div>
              </motion.div>

              {/* Mensagens do chat */}
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === "user" ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} w-full`}
                >
                  <div className={`${msg.role === "user" ? "max-w-[85%]" : "w-full"}`}>
                    <div className={`p-4 rounded-2xl text-sm ${msg.role === "user"
                      ? "bg-magic-pink text-white rounded-tr-none"
                      : "bg-white/10 text-white rounded-tl-none border border-white/5"
                      }`}>
                      <div className="markdown-body">
                        <Markdown>{msg.text}</Markdown>
                      </div>
                    </div>

                    {/* Renderizar Actions A2UI */}
                    {msg.actions && msg.actions.length > 0 && (
                      <ActionRenderer
                        actions={msg.actions}
                        onAddToCart={handleAddToCart}
                        onViewCart={() => {/* FloatingCart já está visível */ }}
                        onQuickAction={(intent) => handleQuickAction(intent)}
                      />
                    )}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none border border-white/5 flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-magic-yellow animate-bounce" />
                    <div className="w-1.5 h-1.5 rounded-full bg-magic-yellow animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 rounded-full bg-magic-yellow animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white/5 border-t border-white/10">
              <div className="relative flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Que sabor você procura?"
                  className="w-full bg-white/10 border border-white/10 rounded-full py-3 px-5 pr-12 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-magic-pink transition-colors"
                />
                <button
                  data-send-button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-1.5 w-9 h-9 rounded-full bg-magic-pink text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <div className="mt-3 flex justify-center">
                <a
                  href="https://delivery.yooga.app/milk-shake-magico/tabs/home"
                  target="_blank"
                  className="text-[10px] text-magic-yellow font-bold uppercase tracking-widest flex items-center gap-1 hover:underline"
                >
                  <ShoppingBag className="w-3 h-3" />
                  Ir para o Delivery
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        id="shakyla-toggle"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center relative overflow-hidden group border-2 transition-all ${isOpen ? "bg-white text-magic-pink border-magic-pink/20" : "bg-magic-pink text-white border-white/20"
          }`}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-8 h-8" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              className="flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-magic-pink to-magic-purple opacity-0 group-hover:opacity-100 transition-opacity" />
              <ShakylaIcon className="w-12 h-12 relative z-10" />
              <div className="absolute inset-0 bg-magic-pink/20 group-hover:bg-transparent transition-colors" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
