import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronDown, Utensils, MessageCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

interface HeroProps {
  onOpenReservation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation }) => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-24 pb-16 bg-[#0A0B0D]">
      {/* Background with Dark Atmospheric Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2000&auto=format&fit=crop"
          alt="Alta Gastronomia Japonesa Kuroki"
          className="w-full h-full object-cover object-center opacity-25 scale-105 transform duration-1000 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-[#0A0B0D]/80 to-[#0A0B0D]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0A0B0D_90%)]" />
      </div>

      {/* Subtle Japanese Watermark Kanji */}
      <div 
        aria-hidden="true"
        className="absolute right-6 top-1/3 -translate-y-1/2 font-kanji text-[180px] lg:text-[260px] font-bold text-white/[0.02] pointer-events-none select-none"
      >
        黒木
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Shokunin Authenticity Badge */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4A373]/30 bg-[#14171E]/70 backdrop-blur-sm mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-[#C84B31] animate-pulse" />
          <span className="text-xs font-semibold tracking-widest text-[#D4A373] uppercase">
            Omakase & Cozinha Kaiseki Autoral
          </span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold tracking-tight text-[#F7F5F0] leading-[1.1] mb-6"
        >
          A Arte Milenar do Corte.{' '}
          <span className="block text-[#D4A373] font-normal italic mt-2">
            A Alma de Tóquio no seu Paladar.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl mx-auto text-base sm:text-lg text-[#9E9B95] font-light leading-relaxed mb-10"
        >
          Pescados frescos selecionados diariamente, maturação a seco e arroz shari temperado com vinagre de cedro Akazu. Uma experiência gastronômica imersiva e inesquecível.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenReservation}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-[#D4A373] hover:bg-[#E5B887] text-[#0A0B0D] font-bold text-sm tracking-wider uppercase px-8 py-4 rounded-full transition-all shadow-xl shadow-[#D4A373]/20"
          >
            <Calendar className="w-4 h-4" />
            <span>Reservar Balcão ou Salão</span>
          </motion.button>

          <a
            href="#cardapio"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-[#161920] hover:bg-[#1E222B] text-[#F7F5F0] border border-white/10 hover:border-[#D4A373]/50 font-semibold text-sm tracking-wider uppercase px-7 py-4 rounded-full transition-all"
          >
            <Utensils className="w-4 h-4 text-[#D4A373]" />
            <span>Conhecer o Cardápio</span>
          </a>

          <a
            href={`https://wa.me/${RESTAURANT_INFO.phoneClean}?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-[#1F2E23]/60 hover:bg-[#1F2E23] text-[#A7F3D0] border border-[#059669]/30 font-semibold text-sm tracking-wider px-6 py-4 rounded-full transition-all"
          >
            <MessageCircle className="w-4 h-4 text-[#34D399]" />
            <span>WhatsApp {RESTAURANT_INFO.phone}</span>
          </a>
        </motion.div>

        {/* Quick Highlights Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8 border-t border-[#D4A373]/15 text-left"
        >
          {RESTAURANT_INFO.stats.map((stat, i) => (
            <div key={i} className="p-3 bg-[#111319]/80 rounded-xl border border-white/5">
              <div className="font-display text-2xl font-bold text-[#D4A373] mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-[#9E9B95] uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <a
        href="#sobre"
        aria-label="Rolar para a seção sobre o restaurante"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[#D4A373]/70 hover:text-[#D4A373] transition-colors animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </a>
    </section>
  );
};
