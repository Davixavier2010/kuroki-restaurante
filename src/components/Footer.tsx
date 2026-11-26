import React from 'react';
import { Phone, MapPin, Calendar } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

interface FooterProps {
  onOpenReservation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenReservation }) => {
  return (
    <footer className="bg-[#07080A] text-[#9E9B95] pt-16 pb-12 border-t border-[#D4A373]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#181B22] border border-[#D4A373]/40 flex items-center justify-center text-[#D4A373] font-kanji font-bold text-xl">
                黒
              </span>
              <div>
                <span className="font-display tracking-[0.25em] text-xl font-bold text-[#F7F5F0] block">
                  KUROKI
                </span>
                <span className="text-[10px] tracking-[0.2em] text-[#D4A373] uppercase font-medium">
                  Gastronomia Japonesa
                </span>
              </div>
            </div>
            <p className="text-xs text-[#9E9B95] leading-relaxed font-light">
              Harmonia entre rigor secular japonês e inovação contemporânea. Pescados frescos maturados artesanalmente para uma experiência gastronômica inigualável.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-bold text-[#F7F5F0] uppercase tracking-wider mb-4">
              Navegação
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#sobre" className="hover:text-[#D4A373] transition-colors">A Filosofia Shokunin</a>
              </li>
              <li>
                <a href="#cardapio" className="hover:text-[#D4A373] transition-colors">Cardápio & Omakase</a>
              </li>
              <li>
                <a href="#localizacao" className="hover:text-[#D4A373] transition-colors">Localização & Valet</a>
              </li>
              <li>
                <a href="#contato" className="hover:text-[#D4A373] transition-colors">Fale com o Concierge</a>
              </li>
              <li>
                <button onClick={onOpenReservation} className="text-[#D4A373] hover:underline">
                  Solicitar Reserva Online
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-display text-sm font-bold text-[#F7F5F0] uppercase tracking-wider mb-4">
              Contato & WhatsApp
            </h4>
            <div className="space-y-3 text-xs">
              <a
                href={`https://wa.me/${RESTAURANT_INFO.phoneClean}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-[#F7F5F0] hover:text-[#D4A373] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4A373] shrink-0" />
                <span className="font-mono text-sm">{RESTAURANT_INFO.phone}</span>
              </a>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
                <span>{RESTAURANT_INFO.address}, {RESTAURANT_INFO.city}</span>
              </div>
            </div>
          </div>

          {/* Reservations & Social */}
          <div>
            <h4 className="font-display text-sm font-bold text-[#F7F5F0] uppercase tracking-wider mb-4">
              Experiência no Balcão
            </h4>
            <p className="text-xs text-[#9E9B95] mb-4">
              Atendimento com capacidade limitada a 12 assentos por turno no balcão principal. Recomendamos reserva antecipada.
            </p>
            <button
              onClick={onOpenReservation}
              className="w-full py-3 rounded-xl bg-[#D4A373] hover:bg-[#E5B887] text-[#0A0B0D] font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Garantir Reserva</span>
            </button>
          </div>

        </div>

        {/* Bottom Credits */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#6E727D] gap-4">
          <div>
            © {new Date().getFullYear()} KUROKI Gastronomia Japonesa Ltda. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[#9E9B95]">Telefone Oficial: {RESTAURANT_INFO.phone}</span>
            <span>•</span>
            <span>Vale do Paraíba - SP</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
