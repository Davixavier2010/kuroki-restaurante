import React from 'react';
import { MapPin, Clock, Car, Phone, Navigation, ExternalLink } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';

export const LocationSection: React.FC = () => {
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${RESTAURANT_INFO.name} ${RESTAURANT_INFO.address} ${RESTAURANT_INFO.city}`)}`;

  return (
    <section id="localizacao" className="py-24 bg-[#0D0F14] relative border-t border-[#D4A373]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#D4A373] mb-3">
            Onde nos Encontrar
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F7F5F0] tracking-tight mb-4">
            Localização & Horários
          </h2>
          <p className="text-[#9E9B95] text-sm sm:text-base font-light">
            Ambiente exclusivo com isolamento acústico, estacionamento com manobrista e fácil acesso no polo gastronômico do Vale do Paraíba.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Address and Details Cards */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Address Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#14171F] border border-[#D4A373]/20 shadow-xl">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#D4A373]/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-[#D4A373]" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#F7F5F0] mb-2">
                    Endereço Kuroki
                  </h3>
                  <p className="text-sm text-[#ECE8DE] font-medium leading-relaxed mb-1">
                    {RESTAURANT_INFO.address}
                  </p>
                  <p className="text-xs text-[#9E9B95] mb-4">
                    {RESTAURANT_INFO.city}
                  </p>
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#D4A373] hover:text-[#E5B887] uppercase tracking-wider"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Abrir no Google Maps / Waze</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#14171F] border border-[#D4A373]/20 shadow-xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#D4A373]/15 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#D4A373]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#F7F5F0]">
                  Horários de Atendimento
                </h3>
              </div>
              
              <div className="space-y-3 divide-y divide-white/5 text-xs">
                {RESTAURANT_INFO.hours.map((item, idx) => (
                  <div key={idx} className="pt-2.5 flex justify-between items-center first:pt-0">
                    <span className="text-[#ECE8DE] font-medium">{item.days}</span>
                    <span className="text-[#D4A373] font-mono font-semibold">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Parking & Direct Phone Card */}
            <div className="p-6 rounded-2xl bg-[#171A23] border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Car className="w-5 h-5 text-[#D4A373]" />
                <span className="text-xs text-[#ECE8DE]">Valet cortesia com manobrista no local</span>
              </div>
              <a
                href={`tel:${RESTAURANT_INFO.phoneClean}`}
                className="flex items-center gap-2 text-xs font-bold text-[#D4A373] hover:underline"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{RESTAURANT_INFO.phone}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Visual Styled Map Preview */}
          <div className="lg:col-span-7">
            <div className="w-full h-full min-h-[380px] rounded-3xl overflow-hidden border border-[#D4A373]/25 bg-[#12151D] relative shadow-2xl flex flex-col justify-between p-8">
              
              {/* Map background illustration & ambient elements */}
              <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#D4A373_1px,transparent_1px)] [background-size:16px_16px]" />
              
              <div className="relative z-10 flex justify-between items-start">
                <div className="bg-[#0A0B0D]/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10 shadow-lg">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-ping" />
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Aberto Hoje para Jantar</span>
                  </div>
                </div>

                <div className="bg-[#0A0B0D]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-xs font-kanji text-[#D4A373]">
                  黒木 所在地
                </div>
              </div>

              {/* Pin Center Graphic */}
              <div className="relative z-10 my-auto text-center py-10">
                <div className="w-16 h-16 bg-[#C84B31] text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-[#C84B31]/50 animate-bounce">
                  <MapPin className="w-8 h-8" />
                </div>
                <h4 className="font-display text-2xl font-bold text-[#F7F5F0] mb-1">
                  KUROKI Gastronomia Japonesa
                </h4>
                <p className="text-sm text-[#D4A373] mb-4">
                  {RESTAURANT_INFO.address}
                </p>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#D4A373] hover:bg-[#E5B887] text-[#0A0B0D] font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full shadow-lg transition-transform hover:scale-105"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Traçar Rota no GPS</span>
                </a>
              </div>

              {/* Footer detail of the map */}
              <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] text-[#9E9B95] gap-2">
                <span>Ponto de referência: Próximo ao Hyde Park e Aquarius</span>
                <span>Contato Telefônico: <strong className="text-white">{RESTAURANT_INFO.phone}</strong></span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
