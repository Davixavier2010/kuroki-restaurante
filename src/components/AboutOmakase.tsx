import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Flame, ShieldCheck, HeartHandshake } from 'lucide-react';

export const AboutOmakase: React.FC = () => {
  const pillars = [
    {
      icon: Sparkles,
      title: 'Maturação a Seco (Jukusei)',
      description: 'Pescados selecionados passam por maturação controlada entre 3 e 14 dias para concentrar umami e amaciar as fibras musculares com precisão molecular.'
    },
    {
      icon: Flame,
      title: 'Carvão Binchotan de Kishu',
      description: 'Usamos carvão vegetal de carvalho branco japonês, atingindo calor radiante acima de 900°C sem fumaça para selar Wagyu A5 e enguia Unagi.'
    },
    {
      icon: ShieldCheck,
      title: 'Shari com Vinagre Akazu',
      description: 'Nosso arroz é temperado com vinagre tinto de borras de saquê maturado por 3 anos em barris de cedro Yoshino, servido sempre à temperatura do corpo.'
    },
    {
      icon: HeartHandshake,
      title: 'Hospitalidade Omotenashi',
      description: 'O serviço discreto e atencioso antecipa todas as necessidades sem invasão, transformando cada visita em uma celebração intimista.'
    }
  ];

  return (
    <section id="sobre" className="py-24 bg-[#0D0E12] relative overflow-hidden border-t border-[#D4A373]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual Storytelling Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-2xl border border-[#D4A373]/30 shadow-2xl relative">
                <img
                  src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=900&auto=format&fit=crop"
                  alt="Preparo de Niguiri pelo Itamae do Kuroki"
                  className="w-full h-[460px] object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0B0D] via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="font-kanji text-sm text-[#D4A373] tracking-widest block mb-1">
                    板前 伝統と進化
                  </span>
                  <p className="text-sm font-light text-[#F7F5F0]">
                    "No corte do peixe, o que você não corta é tão vital quanto o corte que você faz."
                  </p>
                </div>
              </div>

              {/* Floating Accent Stamp */}
              <div className="absolute -top-5 -right-5 w-24 h-24 bg-[#14171E] border border-[#D4A373]/40 rounded-full flex flex-col items-center justify-center p-2 shadow-2xl">
                <span className="font-kanji text-2xl text-[#C84B31] font-bold">匠</span>
                <span className="text-[9px] uppercase tracking-wider text-[#D4A373] text-center font-medium">
                  Mestre Takumi
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Philosophy */}
          <div className="lg:col-span-7 lg:pl-6">
            <div className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A373] mb-3">
              Tradição e Maestria Contemporânea
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-[#F7F5F0] leading-tight mb-6">
              O Ritual do Silêncio e a Perfeição do Sabor
            </h2>

            <p className="text-[#9E9B95] text-base leading-relaxed mb-6 font-light">
              O <strong className="text-[#F7F5F0] font-normal">Kuroki (黒木)</strong> nasceu do desejo de trazer a experiência dos melhores balcões de Ginza diretamente para a região. Não servimos apenas sushi: oferecemos uma jornada de respeito ao ritmo da natureza e à sazonalidade dos oceanos.
            </p>

            <p className="text-[#9E9B95] text-base leading-relaxed mb-10 font-light">
              Cada peixe é recebido fresco, analisado pelo teor de gordura e trabalhado sob a ótica secular do Edomae. Nosso balcão de hinoki acomoda apenas 12 convidados por turno, proporcionando contato direto com o mestre itamae.
            </p>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={idx}
                    whileHover={{ y: -3 }}
                    className="p-5 rounded-xl bg-[#14171F] border border-[#D4A373]/15 hover:border-[#D4A373]/40 transition-colors"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#D4A373]/10 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-[#D4A373]" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#F7F5F0] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#9E9B95] leading-relaxed font-light">
                      {pillar.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
