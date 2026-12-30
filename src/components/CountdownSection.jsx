import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useCountdown } from '../hooks/useCountdown';

export default function CountdownSection({ targetDate, muhurat, auspiciousTithi }) {
  const timeLeft = useCountdown(targetDate);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="py-20 sm:py-24 px-4 bg-[#1A050A] text-white relative overflow-hidden flex flex-col justify-center items-center min-h-[520px]">
      
      {/* Mobile Background */}
      <div 
        className="absolute inset-0 sm:hidden bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: `url('/images/mobile/mobile-countdown-bg.jpg')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A050A]/80 via-[#1A050A]/55 to-[#1A050A]/88 pointer-events-none" />
      </div>

      {/* Desktop Background: crisp high-resolution landscape photo (avoids blurry upscaled mobile image) */}
      <div 
        className="absolute inset-0 hidden sm:block bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: `url('/images/hero-couple-full.jpg')`, backgroundPosition: 'center 32%' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A050A]/82 via-[#1A050A]/72 to-[#1A050A]/88 backdrop-blur-[2px] pointer-events-none" />
      </div>

      <div className="max-w-3xl w-full mx-auto text-center relative z-10 py-6">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <span className="font-script text-2xl sm:text-3xl text-[#F3DCA5] block mb-1">
            The Big Day
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#FFF2D6] drop-shadow-md">
            Counting Down to Forever
          </h2>
          <div className="w-20 h-0.5 bg-[#D4AF65]/75 mx-auto mt-4" />
        </motion.div>

        {/* 2x2 on Mobile, 4x1 on Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 max-w-xs sm:max-w-2xl mx-auto">
          {units.map((unit, idx) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-5 sm:p-6 rounded-2xl bg-black/55 backdrop-blur-md border border-[#D4AF65]/65 shadow-[0_10px_28px_rgba(0,0,0,0.55)] flex flex-col items-center justify-center hover:border-[#F3DCA5] transition"
            >
              <span className="font-display text-4xl sm:text-5xl font-bold text-[#FFF2D6] block leading-none drop-shadow">
                {String(unit.value).padStart(2, '0')}
              </span>
              <span className="text-[11px] sm:text-xs uppercase text-[#E4C788] font-sans font-bold tracking-[0.2em] mt-2.5">
                {unit.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Auspicious Timing Footnote */}
        <div className="mt-9 inline-flex flex-wrap items-center justify-center gap-2 bg-black/50 backdrop-blur-md px-5 py-2.5 rounded-full border border-[#D4AF65]/50 text-xs font-sans text-stone-100">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF65] flex-shrink-0" />
          <span className="font-semibold text-[#F3DCA5]">{muhurat}</span>
          {auspiciousTithi && (
            <>
              <span className="text-[#D4AF65]/60 hidden sm:inline">•</span>
              <span className="text-stone-300 font-serif italic text-sm">{auspiciousTithi}</span>
            </>
          )}
        </div>

      </div>
    </section>
  );
}

