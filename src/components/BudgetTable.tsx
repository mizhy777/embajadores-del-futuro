import React, { useState } from 'react';
import { BUDGET_DATA } from '../data';
import { HelpCircle, DollarSign, Sparkles, TrendingUp } from 'lucide-react';

export default function BudgetTable() {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [calculatorStudents, setCalculatorStudents] = useState<number>(20);

  const totalBudget = 300000000;
  const costPerStudent = totalBudget / 20; // $15,000,000 COP per student

  return (
    <div className="w-full">
      <div className="text-center mb-6">
        <span className="px-3 py-1 bg-[#0E4EA8]/40 text-[#aec6ff] text-xs font-semibold uppercase tracking-wider rounded-full border border-[#aec6ff]/20">
          Transparencia radical
        </span>
        <p className="mt-2 text-slate-300 max-w-xl mx-auto text-sm">
          Cada peso está auditado y destinado directamente al desarrollo cognitivo, logístico y educativo internacional de la delegación de Norte de Santander.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Budget table (7 columns) */}
        <div className="lg:col-span-8 overflow-hidden rounded-2xl border border-white/10 bg-[#061b3a]/60 backdrop-blur-md">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-gradient-to-r from-[#0E4EA8]/30 to-transparent">
                  <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-300">Concepto de Inversión</th>
                  <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-300 text-right">Inversión Estimada (COP)</th>
                  <th className="p-4 text-xs font-bold uppercase tracking-wider text-slate-300 text-center">Detalle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {BUDGET_DATA.map((item) => (
                  <tr 
                    key={item.id} 
                    className={`hover:bg-[#aec6ff]/5 transition-colors cursor-pointer ${
                      selectedItem === item.id ? 'bg-[#aec6ff]/10' : ''
                    }`}
                    onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
                  >
                    <td className="p-4">
                      <div className="font-semibold text-white text-sm sm:text-base">{item.concept}</div>
                      <div className="text-xs text-slate-400 mt-1 sm:hidden">
                        {item.costString} COP
                      </div>
                    </td>
                    <td className="p-4 text-right font-mono text-[#aec6ff] font-semibold text-sm sm:text-base hidden sm:table-cell">
                      {item.costString}
                    </td>
                    <td className="p-4 text-center">
                      <button 
                        className={`p-1.5 rounded-full transition-all duration-200 ${
                          selectedItem === item.id 
                            ? 'bg-[#FF7A00] text-white rotate-45' 
                            : 'bg-[#0E4EA8]/30 text-[#aec6ff] hover:bg-[#0E4EA8]/60'
                        }`}
                        aria-label="Ver detalles descriptivos"
                      >
                        <HelpCircle className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-gradient-to-r from-[#0E4EA8]/40 to-[#FF7A00]/10 border-t-2 border-white/20 font-bold">
                  <td className="p-5 text-base sm:text-lg text-white">Inversión Total</td>
                  <td className="p-5 text-right font-mono text-xl text-glow-orange text-[#FF7A00] hidden sm:table-cell">
                    $300,000,000
                  </td>
                  <td className="p-5 text-center sm:hidden" colSpan={2}>
                    <p className="font-mono text-lg text-[#FF7A00] text-right">$300,000,000 COP</p>
                  </td>
                  <td className="p-5 text-center font-mono text-xs text-slate-300 uppercase tracking-widest hidden sm:table-cell">
                    COP
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Dynamic Detail Card + Impact Calculator (4 columns) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Active tooltip block */}
          <div className="p-6 rounded-2xl border border-[#aec6ff]/20 bg-gradient-to-br from-[#0c1f3c] to-[#040e1f] min-h-[160px] flex flex-col justify-between">
            {selectedItem ? (
              (() => {
                const item = BUDGET_DATA.find(b => b.id === selectedItem);
                return (
                  <div>
                    <div className="flex items-center space-x-2 text-[#FF7A00] font-semibold text-sm mb-2">
                      <Sparkles className="w-4 h-4" />
                      <span>DESGLOSE TÉCNICO</span>
                    </div>
                    <h4 className="text-white font-bold text-base mb-2">{item?.concept}</h4>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{item?.tooltip}</p>
                    <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-xs">
                      <span className="text-slate-400">Porcentaje del total</span>
                      <span className="font-mono text-[#aec6ff] font-bold">
                        {(((item?.costCOP ?? 0) / totalBudget) * 100).toFixed(1)}%
                      </span>
                    </div>
                  </div>
                );
              })()
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-6 h-full text-slate-400">
                <HelpCircle className="w-10 h-10 text-[#aec6ff]/50 mb-3 animate-bounce" />
                <p className="text-xs sm:text-sm font-medium">Sugerencia Interactiva</p>
                <p className="text-xs text-slate-500 mt-1">Haz clic en cualquier renglón del presupuesto para ver detalles de su ejecución.</p>
              </div>
            )}
          </div>

          {/* Interactive Impact Calculator */}
          <div className="p-6 rounded-2xl border border-white/5 bg-[#061b3a]/40 backdrop-blur-md">
            <h4 className="text-white font-bold text-sm sm:text-base flex items-center gap-2 mb-4">
              <TrendingUp className="w-4.5 h-4.5 text-[#FF7A00]" />
              Calculadora de Impacto
            </h4>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-300 block mb-2 font-medium">
                  Número de niños en la misión: <span className="font-mono text-[#FF7A00] font-bold text-base">{calculatorStudents}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={calculatorStudents}
                  onChange={(e) => setCalculatorStudents(parseInt(e.target.value))}
                  className="w-full h-2 bg-[#0E4EA8]/30 rounded-lg appearance-none cursor-pointer accent-[#FF7A00]"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>1 Niño</span>
                  <span>10 Niños</span>
                  <span>20 Niños (Cupo Máximo)</span>
                </div>
              </div>

              <div className="p-4 bg-[#030d1d]/90 rounded-xl space-y-2 border border-white/5">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Inversión Logística:</span>
                  <span className="font-mono text-xs text-white font-semibold">
                    ${(costPerStudent * calculatorStudents).toLocaleString('es-CO')} COP
                  </span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-white/5">
                  <span className="text-xs text-slate-400">Estudiantes beneficiados:</span>
                  <span className="font-mono text-xs font-bold text-[#aec6ff]">
                    {calculatorStudents} Líderes STEM
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-400">Días de Mentoría total:</span>
                  <span className="font-mono text-xs text-[#FF7A00] font-semibold">
                    {calculatorStudents * 5} Días en USA
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-justify text-slate-400 italic">
                *Cada estudiante es acompañado por mentores certificados que garantizan la seguridad integral de los menores durante todo el viaje.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
