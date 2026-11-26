import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroAnimationProps {
  onComplete: () => void;
}

export const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<'rolling' | 'picking' | 'lifting' | 'exit'>('rolling');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const t1 = setTimeout(() => setPhase('picking'), 800);
    const t2 = setTimeout(() => setPhase('lifting'), 1250);
    const t3 = setTimeout(() => setPhase('exit'), 1650);
    const t4 = setTimeout(() => onComplete(), 2000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'exit' ? null : null}
      <motion.div
        key="kuroki-intro"
        initial={{ opacity: 1 }}
        animate={phase === 'exit' ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.35, ease: 'easeInOut' }}
        className="fixed inset-0 z-50 bg-[#0A0B0D] flex flex-col items-center justify-center overflow-hidden select-none"
        aria-label="Animação de abertura Kuroki"
      >
        {/* Subtle radial ambient glow matching site palette */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,163,115,0.06)_0%,transparent_60%)] pointer-events-none" />

        {/* Stage */}
        <div className="relative w-72 h-48 flex items-center justify-center">
          {/* Minimal ground shadow line */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.3 }}
            animate={
              phase === 'lifting' || phase === 'exit'
                ? { opacity: 0.15, scaleX: 0.5 }
                : { opacity: 0.4, scaleX: 1 }
            }
            transition={{ duration: 0.4 }}
            className="absolute bottom-8 w-36 h-1.5 rounded-full bg-black/80 blur-sm"
          />

          {/* Hossomaki + Hashi coordinated group */}
          <motion.div
            animate={
              phase === 'lifting' || phase === 'exit'
                ? { y: -22, scale: 1.04 }
                : { y: 0, scale: 1 }
            }
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center"
          >
            {/* Rolling Hossomaki SVG */}
            <motion.div
              initial={{ x: -200, rotate: -360, opacity: 0 }}
              animate={{ x: 0, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              <svg
                width="68"
                height="68"
                viewBox="0 0 68 68"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Nori (outer dark seaweed ring) */}
                <circle cx="34" cy="34" r="30" fill="#171B22" stroke="#D4A373" strokeWidth="1.5" strokeOpacity="0.45" />
                {/* Shari (rice layer) */}
                <circle cx="34" cy="34" r="24" fill="#F7F5F0" />
                {/* Subtle rice grain accents */}
                <circle cx="22" cy="24" r="1.4" fill="#E2DDD2" />
                <circle cx="45" cy="23" r="1.4" fill="#E2DDD2" />
                <circle cx="21" cy="43" r="1.4" fill="#E2DDD2" />
                <circle cx="46" cy="44" r="1.4" fill="#E2DDD2" />
                {/* Salmon / Tuna core */}
                <rect x="24" y="24" width="20" height="20" rx="6" fill="#C84B31" />
                {/* Subtle salmon marbling line */}
                <path d="M27 31C31 29 37 29 41 31" stroke="#F7F5F0" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M28 37C32 35 36 35 40 37" stroke="#F7F5F0" strokeOpacity="0.25" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </motion.div>

            {/* Hashi (Chopsticks) descending & pinching */}
            <motion.div
              initial={{ x: 160, y: -120, opacity: 0 }}
              animate={
                phase === 'rolling'
                  ? { x: 160, y: -120, opacity: 0 }
                  : { x: 0, y: 0, opacity: 1 }
              }
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center"
            >
              <svg
                width="220"
                height="140"
                viewBox="0 0 220 140"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="overflow-visible"
              >
                {/* Top chopstick */}
                <motion.g
                  initial={{ rotate: 8, y: -8 }}
                  animate={
                    phase === 'picking' || phase === 'lifting' || phase === 'exit'
                      ? { rotate: 0, y: 0 }
                      : { rotate: 8, y: -8 }
                  }
                  transition={{ duration: 0.25, delay: 0.2 }}
                  style={{ transformOrigin: '200px 20px' }}
                >
                  <path
                    d="M95 45 L215 8 L218 14 L97 49 Z"
                    fill="#1C2029"
                    stroke="#D4A373"
                    strokeWidth="1.2"
                  />
                  {/* Gold tip accent */}
                  <path d="M95 45 L112 40 L113 44.5 L97 49 Z" fill="#D4A373" />
                </motion.g>

                {/* Bottom chopstick */}
                <motion.g
                  initial={{ rotate: -6, y: 8 }}
                  animate={
                    phase === 'picking' || phase === 'lifting' || phase === 'exit'
                      ? { rotate: 0, y: 0 }
                      : { rotate: -6, y: 8 }
                  }
                  transition={{ duration: 0.25, delay: 0.2 }}
                  style={{ transformOrigin: '200px 50px' }}
                >
                  <path
                    d="M95 95 L218 52 L220 58 L97 99 Z"
                    fill="#1C2029"
                    stroke="#D4A373"
                    strokeWidth="1.2"
                  />
                  {/* Gold tip accent */}
                  <path d="M95 95 L112 89 L113 93.5 L97 99 Z" fill="#D4A373" />
                </motion.g>
              </svg>
            </motion.div>
          </motion.div>
        </div>

        {/* Subtle Brand Mark appearing as it lifts */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={
            phase === 'lifting' || phase === 'exit'
              ? { opacity: 1, y: 0 }
              : { opacity: 0, y: 8 }
          }
          transition={{ duration: 0.35 }}
          className="text-center mt-2"
        >
          <span className="font-display tracking-[0.35em] text-sm font-bold text-[#D4A373]">
            KUROKI
          </span>
          <span className="block font-kanji text-[11px] text-[#9E9B95] mt-0.5 tracking-widest">
            黒木
          </span>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
