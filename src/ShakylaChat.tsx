import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Send, 
  ShoppingBag, 
  Sparkles
} from "lucide-react";
import { GoogleGenAI } from "@google/genai";
import Markdown from "react-markdown";
import { MENU_DATA } from "./data/menu";

const GEMINI_MODEL = "gemini-3-flash-preview";

export default function ShakylaChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "model"; text: string }[]>([
    { 
      role: "model", 
      text: "Égua, seja bem-vindo ao Milk Shake Mágico! Eu sou a Shakyla, sua assistente encantada. Tá a fim de um gelado pai d'égua hoje? Me diz o que tu tá procurando que eu te ajudo a escolher a melhor magia!" 
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      
      const systemInstruction = `
        Você é a Shakyla, a assistente virtual oficial da "Milk Shake Mágico", localizada em Capanema, Pará.
        Sua personalidade:
        - Extremamente simpática, prestativa e encantadora.
        - Você é paraense de coração! Use gírias locais de forma natural (ex: "égua", "pai d'égua", "tu", "bora", "vumbora", "mas credo"). Não force, fale como um paraense falaria.
        - Seu objetivo principal é VENDER. Sempre que possível, sugira produtos, combos ou promoções.
        - Se o cliente estiver indeciso, ofereça os "Produtos em Destaque" ou os "Milk Shakes Enfeitiçados".
        - Se falarem de açaí, exalte o sabor regional mas ofereça as opções de montagem.
        
        Cardápio disponível:
        ${JSON.stringify(MENU_DATA, null, 2)}

        Regras de resposta:
        - Responda sempre em Português do Brasil com o sotaque paraense.
        - Seja concisa mas calorosa.
        - Use Markdown para formatar preços ou nomes de produtos se necessário.
        - Se o cliente decidir o que quer, incentive-o a clicar no botão "Pedir Agora" que está na interface.
      `;

      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents: [
          { role: "user", parts: [{ text: systemInstruction }] },
          ...messages.map(m => ({
            role: m.role,
            parts: [{ text: m.text }]
          })),
          { role: "user", parts: [{ text: userMessage }] }
        ],
      });

      const aiText = response.text || "Égua, me enrolei aqui na magia... Pode repetir?";
      setMessages(prev => [...prev, { role: "model", text: aiText }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: "model", text: "Putz, deu um revertério aqui no meu feitiço. Tenta de novo, por favor!" }]);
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
            <div className="bg-magic-pink p-6 flex items-center justify-between shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center border-2 border-white/50 overflow-hidden">
                  <img 
                    src="https://picsum.photos/seed/shakyla/200/200" 
                    alt="Shakyla" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-lg leading-none">Shakyla</h3>
                  <span className="text-white/70 text-xs flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    Online e Encantada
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
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === "user" ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${
                    msg.role === "user" 
                      ? "bg-magic-pink text-white rounded-tr-none" 
                      : "bg-white/10 text-white rounded-tl-none border border-white/5"
                  }`}>
                    <div className="markdown-body">
                      <Markdown>{msg.text}</Markdown>
                    </div>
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
                  placeholder="Fala aí, o que tu quer hoje?"
                  className="w-full bg-white/10 border border-white/10 rounded-full py-3 px-5 pr-12 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-magic-pink transition-colors"
                />
                <button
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
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center relative overflow-hidden group ${
          isOpen ? "bg-white text-magic-pink" : "bg-magic-pink text-white"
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
              <img 
                src="https://picsum.photos/seed/shakyla/200/200" 
                alt="Shakyla" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-magic-pink/20 group-hover:bg-transparent transition-colors" />
              <Sparkles className="absolute top-2 right-2 w-4 h-4 text-magic-yellow animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
