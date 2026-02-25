"use client";

import { motion } from "framer-motion";
import {
  ShoppingBag,
  Star,
  Clock,
  MapPin,
  Instagram,
  ArrowRight
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { MENU_DATA } from "@/src/data/menu";
import ShakylaChat from "@/src/ShakylaChat";
import FloatingCart from "@/src/components/cart/FloatingCart";
import ProductCard from "@/src/components/products/ProductCard";
import ProductModal from "@/src/components/products/ProductModal";
import { Product } from "@/src/types/product";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const groupedMenu = useMemo(() => {
    const groups: Record<string, Product[]> = {};
    (MENU_DATA as Product[]).forEach(item => {
      if (!groups[item.categoria]) groups[item.categoria] = [];
      groups[item.categoria].push(item);
    });
    return groups;
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-magic-blue flex items-center justify-center">
        {/* Placeholder para evitar o 'branco' total durante o load */}
        <div className="w-20 h-20 border-4 border-magic-pink border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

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
              <Image
                src="https://cdn-production.yooga.com.br/60c0635474ff595463ecf6f3de6b653c.png"
                alt="Logo"
                width={40}
                height={40}
                className="w-full h-full object-contain"
                unoptimized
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

      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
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
          <Image
            src="https://cdn-production.yooga.com.br/60c0635474ff595463ecf6f3de6b653c.png"
            alt="Milkshake Mágico Banner"
            width={800}
            height={800}
            className="max-w-full max-h-full object-contain"
            unoptimized
          />
          <div className={`absolute inset-0 bg-gradient-to-b from-magic-blue/20 via-magic-blue/60 to-magic-blue transition-opacity duration-1000 ${isScrolled ? 'opacity-100' : 'opacity-0'}`} />
        </motion.div>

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
                href="#menu"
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

      {/* Content Wrapper */}
      <motion.div
        animate={{ opacity: isScrolled ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <section className="py-16 px-6" id="menu">
          <div className="max-w-7xl mx-auto">
            {(Object.entries(groupedMenu) as [string, Product[]][]).map(([category, items]) => (
              <div key={category} className="mb-16 last:mb-0">
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="font-display text-3xl md:text-4xl font-bold text-white">{category}</h2>
                  <div className="h-px flex-grow bg-white/10" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
                  {items.map((item, idx) => (
                    <ProductCard
                      key={item.nome}
                      product={item}
                      index={idx}
                      onOpenModal={handleOpenModal}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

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

        <footer className="py-20 px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center overflow-hidden p-1">
                  <Image
                    src="https://cdn-production.yooga.com.br/60c0635474ff595463ecf6f3de6b653c.png"
                    alt="Logo"
                    width={40}
                    height={40}
                    className="w-full h-full object-contain"
                    unoptimized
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

      <ShakylaChat />
      <FloatingCart />

      <ProductModal
        key={selectedProduct?.nome}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        product={selectedProduct}
      />
    </div>
  );
}
