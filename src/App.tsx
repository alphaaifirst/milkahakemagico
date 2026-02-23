/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  ShoppingBag, 
  Star, 
  Clock, 
  MapPin, 
  Instagram, 
  ArrowRight, 
  IceCream, 
  Coffee, 
  Popcorn,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { MENU_DATA } from "./data/menu";
import ShakylaChat from "./ShakylaChat";

interface MenuItem {
  categoria: string;
  nome: string;
  preco: string;
  descricao: string;
  url_imagem: string;
}

const MENU_ITEMS = [
  {
    id: 1,
    title: "Milk Shake Mágico",
    description: "O clássico cremoso com segredos mágicos em cada gole.",
    icon: <IceCream className="w-8 h-8" />,
    color: "bg-magic-pink",
    tag: "Favorito",
    sizes: ["250ml", "500ml", "1L"]
  },
  {
    id: 2,
    title: "Pipoca Gourmet",
    description: "Crocância banhada em chocolate e magia.",
    icon: <Popcorn className="w-8 h-8" />,
    color: "bg-magic-yellow",
    tag: "Novo",
    sizes: ["P", "M", "G"]
  },
  {
    id: 3,
    title: "Açaí Premium",
    description: "O sabor do Pará com um toque de encantamento.",
    icon: <Sparkles className="w-8 h-8" />,
    color: "bg-magic-cyan",
    tag: "Refrescante",
    sizes: ["300ml", "500ml", "700ml"]
  },
  {
    id: 4,
    title: "Cafés Especiais",
    description: "Energia pura para despertar seus sentidos.",
    icon: <Coffee className="w-8 h-8" />,
    color: "bg-magic-purple",
    tag: "Quente ou Gelado",
    sizes: ["200ml", "400ml"]
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  
  const groupedMenu = useMemo(() => {
    const groups: Record<string, MenuItem[]> = {};
    (MENU_DATA as MenuItem[]).forEach(item => {
      if (!groups[item.categoria]) groups[item.categoria] = [];
      groups[item.categoria].push(item);
    });
    return groups;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // Trigger transition earlier for a smoother feel
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-magic-pink bg-magic-blue text-white">
      {/* Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-magic-purple/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-magic-pink/10 blur-[120px] rounded-full" />
        <div className="absolute top-[30%] right-[10%] w-[30%] h-[30%] bg-magic-cyan/10 blur-[120px] rounded-full" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled ? "glass py-3 opacity-100 translate-y-0" : "bg-transparent py-6 opacity-0 -translate-y-10 pointer-events-none"}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center shadow-lg overflow-hidden p-1">
              <img 
                src="https://cdn-production.yooga.com.br/60c0635474ff595463ecf6f3de6b653c.png" 
                alt="Logo" 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              Milk Shake <span className="text-magic-yellow">Mágico</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#menu" className="hover:text-magic-yellow transition-colors">Cardápio</a>
            <a href="#sobre" className="hover:text-magic-yellow transition-colors">Sobre</a>
            <a href="#contato" className="hover:text-magic-yellow transition-colors">Contato</a>
          </div>

          <motion.a
            href="https://delivery.yooga.app/milk-shake-magico/tabs/home"
            target="_blank"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-magic-pink text-white px-6 py-2.5 rounded-full font-display font-bold text-sm shadow-lg shadow-magic-pink/30 flex items-center gap-2"
          >
            <ShoppingBag className="w-4 h-4" />
            Pedir Agora
          </motion.a>
        </div>
      </nav>

      {/* Hero Section - Full Banner with Splash Logic */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Banner Background */}
        <motion.div 
          initial={{ scale: 1 }}
          animate={{ 
            scale: 1,
            opacity: isScrolled ? 0.4 : 1,
            y: isScrolled ? -100 : 0
          }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 z-0 flex items-center justify-center bg-black"
        >
          <img 
            src="https://cdn-production.yooga.com.br/60c0635474ff595463ecf6f3de6b653c.png" 
            alt="Milkshake Mágico Banner" 
            className="max-w-full max-h-full object-contain"
            referrerPolicy="no-referrer"
          />
          <div className={`absolute inset-0 bg-gradient-to-b from-magic-blue/20 via-magic-blue/60 to-magic-blue transition-opacity duration-1000 ${isScrolled ? 'opacity-100' : 'opacity-0'}`} />
        </motion.div>

        {/* Scroll Indicator - Only visible initially */}
        {!isScrolled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-px h-12 bg-gradient-to-b from-white/0 via-white to-white/0"
            />
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/60 font-bold">Role para entrar</span>
          </motion.div>
        )}

        {/* Hero Content - Revealed on scroll */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center pt-20">
          <motion.div
            animate={{ 
              opacity: isScrolled ? 1 : 0,
              y: isScrolled ? 0 : 100
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-magic-yellow text-magic-blue text-xs font-bold uppercase tracking-widest mb-6 shadow-lg">
              <Star className="w-3 h-3 fill-magic-blue" />
              O Melhor de Capanema
            </div>
            <h1 className="font-display text-6xl md:text-8xl font-bold leading-[0.85] mb-6 tracking-tighter text-white drop-shadow-2xl">
              Onde o Sabor <br />
              Encontra a <span className="text-magic-pink italic">Magia.</span>
            </h1>
            <p className="text-xl text-white/80 max-w-xl mb-10 leading-relaxed drop-shadow-md">
              Descubra uma explosão de cremosidade e cores. Nossos milkshakes são feitos com ingredientes selecionados e um toque secreto de encantamento.
            </p>
            
            <div className="flex flex-wrap gap-5">
              <motion.a
                href="#menu"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-magic-blue px-10 py-5 rounded-2xl font-display font-extrabold text-xl flex items-center gap-3 shadow-2xl"
              >
                Ver Cardápio
                <ArrowRight className="w-6 h-6" />
              </motion.a>
              <motion.a
                href="https://delivery.yooga.app/milk-shake-magico/tabs/home"
                target="_blank"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-magic-pink text-white px-10 py-5 rounded-2xl font-display font-extrabold text-xl flex items-center gap-3 shadow-2xl"
              >
                Pedir Agora
                <ShoppingBag className="w-6 h-6" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Content Wrapper - Revealed on scroll */}
      <motion.div
        animate={{ opacity: isScrolled ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Menu Section - iFood Style Shelves */}
      <section className="py-16 px-6" id="menu">
        <div className="max-w-7xl mx-auto">
          {(Object.entries(groupedMenu) as [string, MenuItem[]][]).map(([category, items], catIdx) => (
            <div key={category} className="mb-16 last:mb-0">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white">{category}</h2>
                <div className="h-px flex-grow bg-white/10" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {items.map((item, idx) => (
                  <motion.div
                    key={item.nome}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="glass p-5 rounded-[1.5rem] relative group hover:bg-white/10 transition-all flex flex-col h-full border border-white/5"
                  >
                    <div className="relative z-10 flex flex-col h-full">
                      {item.url_imagem && (
                        <div className="mb-4 aspect-square rounded-2xl overflow-hidden bg-white/5 border border-white/5">
                          <img 
                            src={item.url_imagem} 
                            alt={item.nome} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-display text-lg font-bold text-white group-hover:text-magic-yellow transition-colors line-clamp-2 pr-2">
                          {item.nome}
                        </h3>
                        <span className="text-magic-yellow font-display font-bold text-sm whitespace-nowrap">
                          {item.preco}
                        </span>
                      </div>
                      
                      {item.descricao && (
                        <p className="text-white/40 text-xs leading-relaxed mb-6 flex-grow line-clamp-3">
                          {item.descricao}
                        </p>
                      )}
                      
                      <div className="mt-auto pt-4 flex items-center justify-between">
                        <div className="flex gap-0.5">
                          {[1,2,3,4,5].map(s => (
                            <Star key={s} className="w-3 h-3 fill-magic-yellow text-magic-yellow" />
                          ))}
                        </div>
                        <motion.a
                          href="https://delivery.yooga.app/milk-shake-magico/tabs/home"
                          target="_blank"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="w-9 h-9 rounded-full bg-magic-pink/10 text-magic-pink flex items-center justify-center hover:bg-magic-pink hover:text-white transition-all shadow-lg"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Info Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-5xl mx-auto glass p-12 md:p-20 rounded-[4rem] relative z-10">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-magic-cyan/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Clock className="text-magic-cyan w-8 h-8" />
              </div>
              <h4 className="font-display text-xl font-bold mb-2">Horário Mágico</h4>
              <p className="text-white/50 text-sm">Todos os dias<br /><span className="text-white">16h às 23h</span></p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-magic-yellow/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin className="text-magic-yellow w-8 h-8" />
              </div>
              <h4 className="font-display text-xl font-bold mb-2">Localização</h4>
              <p className="text-white/50 text-sm">Rua 3 de Maio<br /><span className="text-white">Capanema - PA</span></p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-magic-pink/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Instagram className="text-magic-pink w-8 h-8" />
              </div>
              <h4 className="font-display text-xl font-bold mb-2">Siga a Magia</h4>
              <p className="text-white/50 text-sm">Novidades diárias<br /><span className="text-white">@milkshakemagico</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center overflow-hidden p-1">
                <img 
                  src="https://cdn-production.yooga.com.br/60c0635474ff595463ecf6f3de6b653c.png" 
                  alt="Logo" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-display text-xl font-bold">Milk Shake Mágico</span>
            </div>
            <p className="text-white/30 text-sm">© 2025 Milk Shake Mágico. Feito com amor e magia em Capanema.</p>
          </div>

          <div className="flex gap-8">
            <a href="#" className="text-white/40 hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">Termos</a>
            <a href="#" className="text-white/40 hover:text-white transition-colors">Trabalhe Conosco</a>
          </div>

          <div className="flex gap-4">
            <motion.a whileHover={{ y: -3 }} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors">
              <Instagram className="w-5 h-5" />
            </motion.a>
            <motion.a whileHover={{ y: -3 }} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors">
              <ShoppingBag className="w-5 h-5" />
            </motion.a>
          </div>
        </div>
      </footer>

      </motion.div>

      {/* Shakyla Virtual Assistant */}
      <ShakylaChat />
    </div>
  );
}
