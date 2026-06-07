import React, { useState } from 'react';
import { STUDENTS_DATA } from '../data';
import { MapPin, Target, Sparkles, Star } from 'lucide-react';

export default function KidsShowcase() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string>(STUDENTS_DATA[0].id);

  const selectedStudent = STUDENTS_DATA.find(s => s.id === selectedId) || STUDENTS_DATA[0];

  return (
    <div className="w-full">
      <div className="text-center mb-10">
        <span className="px-3 py-1 bg-[#FF7A00]/10 text-[#FF7A00] text-xs font-semibold uppercase tracking-wider rounded-full border border-[#FF7A00]/20">
          Nuestros Embajadores
        </span>
        <h3 className="mt-3 font-display font-bold text-2xl sm:text-3xl text-white">
          Líderes que Inspiran al Territorio
        </h3>
        <p className="mt-2 text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
          Ellos representan a los 20 niños de municipios rurales de Norte de Santander seleccionados por su pasión científica. Conoce sus historias, sueños y metas aeroespaciales.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Tab List of Kids (5 columns) */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2">Selecciona un embajador:</p>
          <div className="space-y-3">
            {STUDENTS_DATA.map((kid) => {
              const isSelected = kid.id === selectedId;
              return (
                <button
                  key={kid.id}
                  onClick={() => setSelectedId(kid.id)}
                  onMouseEnter={() => setHoveredId(kid.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`w-full text-left p-4 rounded-2xl flex items-center space-x-4 transition-all duration-300 border cursor-pointer ${
                    isSelected 
                      ? 'bg-gradient-to-r from-[#0E4EA8]/35 to-transparent border-[#aec6ff]/40 shadow-lg scale-[1.02] pl-6' 
                      : 'bg-[#061b3a]/40 border-white/5 hover:border-[#aec6ff]/20 hover:bg-[#0E4EA8]/10'
                  }`}
                >
                  <div className="text-3xl sm:text-4xl p-2.5 bg-gradient-to-br from-[#0E4EA8]/20 to-[#0c1f3c] rounded-xl border border-white/10 group-hover:scale-110 transition-transform">
                    {kid.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display font-bold text-white text-base truncate">{kid.name}</h4>
                      <span className="text-xs font-semibold font-mono text-[#FF7A00]">{kid.age} años</span>
                    </div>
                    <div className="flex items-center text-xs text-slate-300 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#FF7A00] mr-1 flex-shrink-0" />
                      <span className="truncate">{kid.municipio}, N.S.</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Detailed Info Card (7 columns) */}
        <div className="lg:col-span-7 flex">
          <div className="w-full p-6 sm:p-8 rounded-3xl border border-[#aec6ff]/20 bg-gradient-to-br from-[#05142e] via-[#061b3a] to-[#041026] flex flex-col justify-between relative overflow-hidden box-glow-blue">
            {/* Cosmos atmosphere back glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#FF7A00] opacity-5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div>
                  <span className="text-xs font-bold text-[#FF7A00] uppercase tracking-widest block mb-1">PROYECTO DE VIDA</span>
                  <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white">{selectedStudent.name}</h3>
                </div>
                <div className="px-3.5 py-1.5 bg-[#0E4EA8]/30 rounded-full border border-[#aec6ff]/20 text-xs font-semibold text-[#aec6ff] flex items-center space-x-1">
                  <Star className="w-3.5 h-3.5 fill-[#aec6ff] text-[#aec6ff]" />
                  <span>Embajador STEM</span>
                </div>
              </div>

              {/* Inspiration Quote */}
              <div className="relative">
                <span className="text-6xl text-[#0E4EA8] font-serif absolute -top-8 -left-4 opacity-30 select-none">“</span>
                <p className="text-white italic text-base sm:text-lg pl-4 leading-relaxed font-medium relative z-10">
                  {selectedStudent.quote}
                </p>
              </div>

              {/* Career Goal */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center">
                  <Target className="w-4 h-4 text-[#FF7A00] mr-1.5" />
                  Meta Aeroespacial a Largo Plazo
                </span>
                <p className="text-slate-200 text-sm sm:text-base pl-5 border-l-2 border-[#FF7A00] bg-white/5 py-2.5 px-3 rounded-r-xl">
                  {selectedStudent.dream}
                </p>
              </div>

              {/* STEM Interest Tags */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center">
                  <Sparkles className="w-4 h-4 text-[#aec6ff] mr-1.5" />
                  Foco Técnico de Formación
                </span>
                <div className="flex flex-wrap gap-2 pl-1">
                  <span className="px-3 py-1 bg-[#0E4EA8]/35 text-[#aec6ff] border border-[#aec6ff]/20 rounded-full text-xs font-mono">
                    {selectedStudent.stemInterest}
                  </span>
                  <span className="px-3 py-1 bg-white/5 text-slate-300 border border-white/10 rounded-full text-xs font-mono">
                    Astronaut Training Experience (NASA ATX)
                  </span>
                  <span className="px-3 py-1 bg-white/5 text-slate-300 border border-white/10 rounded-full text-xs font-mono">
                    Inglés Técnico Aeroespacial
                  </span>
                </div>
              </div>
            </div>

            {/* Micro footprint note */}
            <div className="mt-8 pt-4 border-t border-white/5 text-xs text-slate-400 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <span>Municipio representatitivo: <strong>{selectedStudent.municipio}</strong></span>
              <span className="text-slate-400 text-[11px] bg-[#0E4EA8]/10 px-2.5 py-1 rounded-md border border-[#aec6ff]/10">
                1 de los 20 talentos excepcionales
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
