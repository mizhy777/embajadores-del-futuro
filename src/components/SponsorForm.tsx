import React, { useState } from 'react';
import { SponsorTier } from '../types';
import { SPONSOR_TIERS } from '../data';
import { CheckCircle2, ChevronRight, FileText, Send, Sparkles, Building2, Mail, Phone } from 'lucide-react';

interface SponsorFormProps {
  selectedTierId: 'plata' | 'oro' | 'principal';
  onTierChange: (id: 'plata' | 'oro' | 'principal') => void;
}

export default function SponsorForm({ selectedTierId, onTierChange }: SponsorFormProps) {
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [representativeName, setRepresentativeName] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  
  // Submission simulation state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<any>(null);

  const activeTier = SPONSOR_TIERS.find(t => t.id === selectedTierId) || SPONSOR_TIERS[1];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !email) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      const completionCode = `EF-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedData({
        companyName,
        email,
        phone: phone || '+57 (No provisto)',
        representativeName: representativeName || 'Representante Legal',
        tier: activeTier,
        completionCode,
        date: new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' }),
      });
      setIsSubmitting(false);
    }, 1200);
  };

  const handleReset = () => {
    setCompanyName('');
    setEmail('');
    setPhone('');
    setRepresentativeName('');
    setCustomMessage('');
    setSubmittedData(null);
  };

  if (submittedData) {
    return (
      <div className="p-6 sm:p-10 rounded-3xl border-2 border-emerald-500/30 bg-gradient-to-br from-[#041d13] to-[#040e1f] text-white space-y-6 box-glow-blue animate-fade-in">
        <div className="flex items-center space-x-3 text-emerald-400">
          <div className="p-3 bg-emerald-500/20 rounded-full">
            <CheckCircle2 className="w-8 h-8 text-emerald-400" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white">¡Solicitud Procesada Exitosamente!</h3>
            <p className="text-xs text-emerald-300 font-mono tracking-wider">CÓDIGO DE RADICADO: {submittedData.completionCode}</p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
          <p className="text-sm text-slate-300 leading-relaxed text-justify">
            Apreciado <strong>{submittedData.representativeName}</strong>, se ha radicado oficialmente el interés de 
            patrocinio de nivel <strong className="text-[#FF7A00] font-bold">{submittedData.tier.name}</strong> para la empresa 
            <strong> {submittedData.companyName}</strong>. 
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono pt-2 border-t border-white/5">
            <div>
              <span className="text-slate-400 block uppercase">Empresa:</span>
              <span className="text-white font-bold">{submittedData.companyName}</span>
            </div>
            <div>
              <span className="text-slate-400 block uppercase">Nivel de Alianza:</span>
              <span className="text-white font-bold">{submittedData.tier.priceNumeric} ({submittedData.tier.name})</span>
            </div>
            <div>
              <span className="text-slate-400 block uppercase">Correo Corporativo:</span>
              <span className="text-white font-bold">{submittedData.email}</span>
            </div>
            <div>
              <span className="text-slate-400 block uppercase">Fecha de radicado:</span>
              <span className="text-white font-bold">{submittedData.date}</span>
            </div>
          </div>
        </div>

        {/* Customized Official Proposal Document generator block */}
        <div className="p-6 rounded-2xl border border-dashed border-[#aec6ff]/20 bg-[#061b3a]/40 text-xs text-slate-300 pr-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-white font-semibold">
              <FileText className="w-4 h-4 text-[#aec6ff]" />
              <span>CARTA DE INTENCIÓN GENERADA</span>
            </div>
            <span className="text-[10px] bg-[#0E4EA8]/30 px-2 py-0.5 rounded text-[#aec6ff] font-mono">Borrador Oficial</span>
          </div>
          
          <p className="italic text-slate-300 leading-normal pl-3 border-l-2 border-[#aec6ff]/60">
            "Por medio del presente, {submittedData.companyName} manifiesta formalmente su voluntad de co-financiar el programa social 'Embajadores del Futuro 2026' con un aporte de {submittedData.tier.priceNumeric} COP, gozando de exclusividades y beneficios corporativos para inspirar 20 talentos locales."
          </p>
          
          <div className="text-[10px] text-slate-500 text-center">
            Nuestros asesores de relaciones corporativas te contactarán al correo <strong>{submittedData.email}</strong> o número <strong>{submittedData.phone}</strong> dentro de las próximas 24 horas hábiles para coordinar la formalización tributaria y entrega de facturas exentas.
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={() => window.print()}
            className="flex-1 py-3 px-4 bg-[#0E4EA8]/35 hover:bg-[#0E4EA8]/60 text-white font-bold text-sm rounded-xl transition-all border border-[#aec6ff]/35 text-center cursor-pointer"
          >
            Imprimir Convenio
          </button>
          
          <button
            onClick={handleReset}
            className="flex-1 py-3 px-4 bg-transparent hover:bg-white/5 text-slate-400 hover:text-white font-bold text-sm rounded-xl transition-all border border-white/10 text-center cursor-pointer"
          >
            Registrar otro Patrocinio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto p-6 sm:p-8 rounded-3xl border border-white/10 bg-[#061b3af2] backdrop-blur-md relative box-glow-blue">
      {/* Absolute badge */}
      <div className="absolute top-0 right-8 -translate-y-1/2 px-3.5 py-1 bg-[#0E4EA8] text-[#aec6ff] text-[11px] font-mono rounded-full border border-[#aec6ff]/30 flex items-center gap-1.5 shadow-md">
        <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-spin" style={{ animationDuration: '6s' }} />
        <span>Inscripción Activa</span>
      </div>

      <div className="mb-6">
        <h3 className="font-display font-extrabold text-[#aec6ff] text-xl tracking-tight sm:text-2xl">
          Formulario de Vinculación
        </h3>
        <p className="text-xs text-slate-400 mt-1 leading-normal">
          Por favor complete los datos institucionales de su compañía. Recibirá la carpeta formal de patrocinio y el certificado de donación deducible de impuestos de forma instantánea.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Tier dropdown / tabs selector inside form for optimal UX */}
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
            Selección del Nivel de Patrocinio
          </label>
          <div className="grid grid-cols-3 gap-2">
            {SPONSOR_TIERS.map((tier) => {
              const isSelected = tier.id === selectedTierId;
              return (
                <button
                  type="button"
                  key={tier.id}
                  onClick={() => onTierChange(tier.id)}
                  className={`py-2 px-1 text-center rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0E4EA8] border-[#aec6ff] text-white shadow-lg shadow-[#0E4EA8]/35'
                      : 'bg-[#030d1d] border-white/5 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="block">{tier.name}</span>
                  <span className={`block text-[10px] font-mono font-medium ${isSelected ? 'text-[#FF7A00]' : 'text-slate-500'}`}>
                    {tier.priceNumeric}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Inputs */}
        <div className="space-y-3.5">
          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Empresa / Nombre Institucional
            </label>
            <div className="relative">
              <Building2 className="w-4.5 h-4.5 text-slate-500 absolute left-3 top-3.5" />
              <input
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Ej. Tech Colombia SAS"
                className="w-full pl-10 pr-4 py-3 bg-[#030d1d] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#FF7A00] transition-colors font-medium placeholder-slate-500"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Email Corporativo de Contacto
            </label>
            <div className="relative">
              <Mail className="w-4.5 h-4.5 text-slate-500 absolute left-3 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@empresa.com"
                className="w-full pl-10 pr-4 py-3 bg-[#030d1d] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#FF7A00] transition-colors font-medium placeholder-slate-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Teléfono / WhatsApp
              </label>
              <div className="relative">
                <Phone className="w-4.5 h-4.5 text-slate-500 absolute left-3 top-3.5" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+57 300 123 4567"
                  className="w-full pl-10 pr-4 py-3 bg-[#030d1d] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#FF7A00] transition-colors font-medium placeholder-slate-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                Representante Legal / Encargado
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={representativeName}
                  onChange={(e) => setRepresentativeName(e.target.value)}
                  placeholder="Ej. Dra. María Gómez"
                  className="w-full px-4 py-3 bg-[#030d1d] border border-white/10 rounded-xl text-white text-sm focus:outline-none focus:border-[#FF7A00] transition-colors font-medium placeholder-slate-500"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Notas adicionales o Reclamos de Exclusividad (Opcional)
            </label>
            <textarea
              rows={2}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Escriba aquí los requisitos de exclusividad de sector, o de agenda que posea su compañía."
              className="w-full p-3 bg-[#030d1d] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-[#FF7A00] transition-colors placeholder-slate-500 resize-none font-medium"
            />
          </div>
        </div>

        {/* Selected Tier specs preview banner */}
        <div className="p-3.5 rounded-xl bg-[#0E4EA8]/15 border border-[#0E4EA8]/40 flex items-center justify-between text-xs sm:text-xs">
          <div>
            <span className="text-slate-400">Beneficio clave del plan:</span>
            <span className="text-white font-semibold block mt-0.5 truncate max-w-[280px]">
              {activeTier.benefits[0]}
            </span>
          </div>
          <span className="font-mono text-[#FF7A00] font-extrabold whitespace-nowrap pl-2 text-sm">
            {activeTier.priceNumeric}
          </span>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3.5 bg-[#FF7A00] hover:bg-[#E55F00] text-white font-bold text-sm sm:text-base rounded-xl transition-all active:scale-98 cursor-pointer flex items-center justify-center space-x-2 box-glow-orange disabled:opacity-50"
        >
          {isSubmitting ? (
            <span className="flex items-center space-x-2">
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Validando Credenciales Corporativas...</span>
            </span>
          ) : (
            <span className="flex items-center justify-center space-x-1.5">
              <span>ENVIAR SOLICITUD DE PATROCINIO</span>
              <Send className="w-4 h-4 ml-1" />
            </span>
          )}
        </button>

        <p className="text-[10px] text-slate-500 text-center leading-normal">
          Al enviar esta solicitud acepta que 'Embajadores del Futuro' procese sus datos institucionales según las leyes colombianas de tratamiento de datos personales (Habeas Data).
        </p>
      </form>
    </div>
  );
}
