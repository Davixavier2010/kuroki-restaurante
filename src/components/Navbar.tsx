import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Calendar, Menu, X, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

interface NavbarProps {
  onOpenReservation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'O Restaurante', href: '#sobre' },
    { name: 'Cardápio', href: '#cardapio' },
    { name: 'Omakase', href: '#omakase' },
    { name: 'Localização', href: '#localizacao' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0B0D]/95 backdrop-blur-md border-b border-[#D4A373]/15 shadow-2xl py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <span className="w-10 h-10 rounded-full bg-[#181B22] border border-[#D4A373]/40 flex items-center justify-center text-[#D4A373] font-kanji font-bold text-xl shadow-inner group-hover:border-[#D4A373] transition-colors">
              黒
            </span>
            <div className="flex flex-col">
              <span className="font-display tracking-[0.25em] text-xl font-bold text-[#F7F5F0] group-hover:text-[#D4A373] transition-colors">
                KUROKI
              </span>
              <span className="text-[10px] tracking-[0.2em] text-[#D4A373] uppercase font-medium">
                Alta Gastronomia Japonesa
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-[#ECE8DE]/80 hover:text-[#D4A373] transition-colors tracking-wider"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs: Phone & Reservation */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`https://wa.me/${RESTAURANT_INFO.phoneClean}?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-[#ECE8DE]/90 hover:text-[#D4A373] py-2 px-3 rounded-full border border-white/10 hover:border-[#D4A373]/40 transition-all"
              title="Atendimento via WhatsApp ou Telefone"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4A373]" />
              <span className="font-semibold">{RESTAURANT_INFO.phone}</span>
            </a>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenReservation}
              className="flex items-center gap-2 bg-[#D4A373] hover:bg-[#E5B887] text-[#0A0B0D] font-semibold text-xs tracking-wider uppercase px-4 py-2.5 rounded-full transition-colors shadow-lg shadow-[#D4A373]/15"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Reservar Mesa</span>
            </motion.button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={onOpenReservation}
              className="bg-[#D4A373] text-[#0A0B0D] text-xs font-semibold px-3 py-1.5 rounded-full"
            >
              Reservar
            </motion.button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#ECE8DE] hover:text-[#D4A373] focus:outline-none"
              aria-label="Abrir menu de navegação"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#0F1116] border-b border-[#D4A373]/20 px-6 py-6"
          >
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base text-[#ECE8DE] hover:text-[#D4A373] py-1 border-b border-white/5 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <a
                  href={`https://wa.me/${RESTAURANT_INFO.phoneClean}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#1A1D24] text-sm text-[#F7F5F0] border border-[#D4A373]/30"
                >
                  <Phone className="w-4 h-4 text-[#D4A373]" />
                  <span>Ligue: {RESTAURANT_INFO.phone}</span>
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenReservation();
                  }}
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#D4A373] text-[#0A0B0D] font-bold text-sm tracking-wider uppercase"
                >
                  <UtensilsCrossed className="w-4 h-4" />
                  <span>Agendar Reserva</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
