import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="hidden sm:flex items-center gap-2 bg-[#14171F] border border-[#25D366]/40 text-white px-4 py-2.5 rounded-2xl shadow-2xl relative"
          >
            <div className="flex flex-col">
              <span className="text-xs font-bold text-[#F7F5F0]">WhatsApp Kuroki</span>
              <span className="text-[11px] text-[#25D366] font-mono">{RESTAURANT_INFO.phone}</span>
            </div>
            <button
              onClick={() => setShowTooltip(false)}
              className="ml-2 text-[#9E9B95] hover:text-white"
              aria-label="Fechar aviso"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={`https://wa.me/${RESTAURANT_INFO.phoneClean}?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-[#0A0B0D] flex items-center justify-center shadow-2xl shadow-[#25D366]/40 transition-colors relative"
        aria-label="Abrir conversa no WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-current" />
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#C84B31] border-2 border-[#0A0B0D] animate-pulse" />
      </motion.a>
    </div>
  );
};
