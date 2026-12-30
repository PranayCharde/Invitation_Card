import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Sparkles, Sun, Heart, PartyPopper } from 'lucide-react';

export default function EventsSection({ events, onAddCalendar }) {
  const getEventIcon = (type) => {
    switch (type) {
      case 'sun':
        return <Sun className="w-6 h-6 text-amber-500" />;
      case 'sparkles':
        return <Sparkles className="w-6 h-6 text-emerald-600" />;
      case 'heart':
        return <Heart className="w-6 h-6 text-rose-700 fill-rose-700" />;
      case 'party-popper':
        return <PartyPopper className="w-6 h-6 text-purple-600" />;
      default:
        return <Sparkles className="w-6 h-6 text-royalGold" />;
    }
  };

  return (
    <section id="events" className="py-20 sm:py-24 px-4 bg-[#23050C] text-[#FFF8EF] relative overflow-hidden">
      
      {/* MOBILE EVENTS VIEW */}
      <div className="sm:hidden max-w-sm mx-auto relative z-10 py-6">
        <div 
          className="absolute inset-0 bg-cover bg-center rounded-3xl opacity-20 pointer-events-none"
          style={{ backgroundImage: `url('/images/mobile/mobile-events-bg.jpg')` }}
        />

        {/* Header */}
        <div className="text-center mb-8 relative z-10">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#D4AF65] font-sans font-bold block mb-1">
            Sacred Celebration
          </span>
          <h2 className="font-display text-3xl font-bold text-[#FFF2D6] tracking-wide">
            Wedding Event
          </h2>
          <div className="flex items-center justify-center space-x-2 my-2.5 text-[#D4AF65]">
            <div className="w-8 h-px bg-[#D4AF65]/70" />
            <Heart className="w-3.5 h-3.5 fill-[#D4AF65] text-[#D4AF65]" />
            <div className="w-8 h-px bg-[#D4AF65]/70" />
          </div>
        </div>

        {/* Event Cards sourced from weddingData */}
        <div className="space-y-4 relative z-10">
          {events.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-5 rounded-2xl bg-[#360914]/95 border border-[#D4AF65]/70 flex flex-col gap-3 shadow-xl"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-[#4A101B] border border-[#D4AF65]/50 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Heart className="w-5 h-5 text-[#F3DCA5] fill-[#F3DCA5]/25" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-bold text-lg text-[#FFF2D6] leading-tight">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#E4C788] font-sans font-semibold mt-1">
                    {item.date} • {item.time}
                  </p>
                  <p className="text-xs text-stone-300 font-sans mt-0.5">
                    {item.venue}
                  </p>
                </div>
              </div>
              <button
                onClick={() => onAddCalendar(item)}
                className="w-full py-2.5 rounded-full border border-[#D4AF65]/70 hover:bg-[#D4AF65] hover:text-[#2E0A11] text-[#F3DCA5] text-xs font-sans uppercase tracking-wider font-semibold transition flex items-center justify-center space-x-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Add to Calendar</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* DESKTOP EVENTS VIEW */}
      <div className="hidden sm:block max-w-6xl mx-auto relative z-10">
        
        {/* Section Heading — High contrast champagne gold & ivory on deep maroon */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-[0.35em] text-[#E4C788] font-sans font-bold block mb-2">
            Sacred Auspicious Celebration
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#FFF2D6] drop-shadow-sm">
            Wedding Itinerary & Event
          </h2>
          <p className="font-serif italic text-stone-300 mt-3 text-base sm:text-lg max-w-xl mx-auto">
            Join us as we celebrate this sacred milestone of laughter, music, and blessings
          </p>
          <div className="w-20 h-0.5 bg-royalGold mx-auto mt-5"></div>
        </div>

        {/* Event Card(s) */}
        <div className={events.length === 1 ? "max-w-2xl mx-auto" : "grid grid-cols-1 md:grid-cols-2 gap-8"}>
          {events.map((ev, idx) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`relative rounded-3xl p-6 sm:p-8 bg-[#FFFBF4] text-[#32151B] border shadow-2xl hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-300 flex flex-col justify-between group overflow-hidden ${
                ev.isMain ? 'border-2 border-royalGold ring-2 ring-royalGold/30' : 'border-royalGold/40 hover:border-royalGold'
              }`}
            >
              
              {/* Highlight Badge for Main Ceremony */}
              {ev.isMain && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-[#D4AF65] to-[#E4C788] text-[#2E0A11] text-[11px] uppercase font-sans font-extrabold tracking-widest px-4 py-1.5 rounded-bl-2xl shadow-sm">
                  Shubh Vivah
                </div>
              )}

              <div>
                {/* Header with Icon & Timing */}
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#FFF3E2] border border-royalGold/50 flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    {getEventIcon(ev.icon)}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold text-burgundy-800 leading-tight">
                      {ev.name}
                    </h3>
                    <p className="font-script text-2xl text-royalGold-800 leading-tight">
                      {ev.subName}
                    </p>
                  </div>
                </div>

                {/* Event Details Pills */}
                <div className="space-y-2.5 my-5 bg-[#FFF6E9] p-4 rounded-2xl border border-royalGold/30 text-sm font-sans text-stone-700">
                  <div className="flex items-center space-x-2.5">
                    <Calendar className="w-4 h-4 text-royalGold-800 flex-shrink-0" />
                    <span className="font-semibold text-burgundy-800">{ev.date}</span>
                  </div>
                  <div className="flex items-center space-x-2.5">
                    <Clock className="w-4 h-4 text-royalGold-800 flex-shrink-0" />
                    <span className="font-medium text-stone-800">{ev.time}</span>
                  </div>
                  <div className="flex items-start space-x-2.5">
                    <MapPin className="w-4 h-4 text-royalGold-800 flex-shrink-0 mt-0.5" />
                    <span className="font-medium text-stone-800">{ev.venue}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="font-serif italic text-stone-700 text-base leading-relaxed mb-6">
                  {ev.description}
                </p>
              </div>

              {/* Footer with Dress Code and Add to Calendar */}
              <div className="pt-4 border-t border-royalGold/25 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs">
                  <span className="text-stone-500 uppercase tracking-widest text-[11px] font-sans font-bold block">Dress Code</span>
                  <span className="font-sans font-semibold text-burgundy-800">{ev.dressCode}</span>
                </div>

                <button
                  onClick={() => onAddCalendar(ev)}
                  className="px-5 py-2.5 rounded-full border-2 border-royalGold/80 hover:bg-royalGold hover:text-[#2E0A11] text-royalGold-800 text-xs font-sans uppercase tracking-wider font-bold transition flex items-center space-x-1.5"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Add to Calendar</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

