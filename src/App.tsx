import React, { useState, useRef } from 'react';
import StarField from './components/StarField';
import Navbar from './components/Navbar';
import KidsShowcase from './components/KidsShowcase';
import BudgetTable from './components/BudgetTable';
import SponsorForm from './components/SponsorForm';
import { STUDENTS_DATA, PHASES_DATA, SPONSOR_TIERS } from './data';
import {
  Rocket, Star, Compass, Award, Users, Shield, Target,
  ChevronRight, Phone, Mail, MapPin, Building, Calendar, ArrowRight,
  TrendingUp, Eye, Globe, Share2, Sparkles, BookOpen, Quote, CheckCircle2
} from 'lucide-react';

export default function App() {
  const [selectedTierId, setSelectedTierId] = useState<'plata' | 'oro' | 'principal'>('principal');
  const [activeTab, setActiveTab] = useState<number>(1);
  const [copiedPhone, setCopiedPhone] = useState(false);

  // Scroll handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleSelectTierForForm = (tierId: 'plata' | 'oro' | 'principal') => {
    setSelectedTierId(tierId);
    scrollToSection('formulario');
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
  <>
      <StarField />

      <div className="relative z-10 min-h-screen bg-transparent text-slate-100 overflow-x-hidden selection:bg-[#FF7A00] selection:text-white">

        {/* Shared Sticky Nav */}
        <Navbar
          onNavigate={scrollToSection}
          onOpenConsultation={() => scrollToSection('formulario')}
        />

        {/* HERO SECTION MATCHING KEY GRAPHICS */}
        <section id="hero" className="relative pt-32 pb-20 sm:pt-40 sm:pb-32 flex flex-col items-center justify-center min-h-[90vh]">
          {/* Background Atmosphere Lights */}
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-gradient-to-r from-[#0E4EA8]/10 via-[#FF7A00]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">

            {/* Convocatoria Badge */}
            <div className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full border border-[#aec6ff]/20 bg-[#0E4EA8]/15 backdrop-blur-md animate-bounce" style={{ animationDuration: '4s' }}>
              <span className="w-2.5 h-2.5 bg-[#FF7A00] rounded-full animate-ping" />
              <span className="font-display font-semibold text-xs tracking-[0.2em] text-[#aec6ff] uppercase">
                Convocatoria Nacional 2026
              </span>
            </div>

            {/* Master title */}
            <div className="space-y-4">
              <h1 className="font-display font-extrabold text-white text-4xl sm:text-6xl md:text-7xl tracking-tight leading-none">
                Embajadores <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#aec6ff] via-white to-[#FF7A00] text-glow-orange">
                  del Futuro
                </span>
              </h1>

              <p className="max-w-3xl mx-auto text-slate-200 text-base sm:text-xl font-normal leading-relaxed text-justify sm:text-center">
                Llevamos a <strong>20 niños de escuelas rurales de Norte de Santander</strong> directo al <strong>Kennedy Space Center (NASA)</strong> para inspirar y catalizar a la próxima generación de líderes científicos y tecnológicos de Colombia.
              </p>
            </div>

            {/* Buttons matching design schema */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={() => scrollToSection('formulario')}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#FF7A00] to-[#E55F00] hover:from-[#FF8F26] hover:to-[#FF7A00] text-white font-extrabold rounded-full shadow-lg hover:shadow-orange-500/20 active:scale-97 cursor-pointer transition-all duration-200 text-base flex items-center justify-center gap-2"
              >
                <Rocket className="w-5 h-5 animate-pulse" />
                ¡Sé parte del cambio!
              </button>

              <button
                onClick={() => scrollToSection('mision')}
                className="w-full sm:w-auto px-8 py-4 bg-transparent border border-white/20 hover:border-[#aec6ff] text-white hover:bg-white/5 font-semibold rounded-full active:scale-97 cursor-pointer transition-all duration-200 text-base"
              >
                Conoce el programa
              </button>
            </div>
          </div>

          {/* Dynamic down indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-1 opacity-50 cursor-pointer" onClick={() => scrollToSection('mision')}>
            <span className="text-xs font-mono text-slate-300 uppercase tracking-widest">Nuestra Misión</span>
            <div className="w-1 h-8 bg-gradient-to-b from-white/40 to-transparent rounded-full animate-bounce" />
          </div>
        </section>

        {/* SECTION 1: NUESTRA MISIÓN */}
        <section id="mision" className="py-24 border-t border-white/5 bg-[#030d1d]/30 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

              {/* Descriptive texts (7 columns) */}
              <div className="lg:col-span-7 space-y-6">
                <span className="text-xs font-bold text-[#FF7A00] uppercase tracking-widest block">FORJANDO MAÑANAS</span>
                <h2 className="font-display font-extrabold text-white text-3xl sm:text-5xl tracking-tight leading-tight">
                  Nuestra Misión: <br />
                  <span className="text-[#aec6ff]">Forjar Líderes de Ciencia</span>
                </h2>

                <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed text-justify">
                  <p>
                    Seleccionamos a <strong>20 talentos excepcionales</strong> provenientes de comunidades rurales expuestas del departamento de Norte de Santander, abriéndoles las puertas a una inmersión científica intensiva en el ecosistema aeroespacial real de la NASA.
                  </p>
                  <p>
                    Embajadores del Futuro es mucho más que un viaje educativo. Es un programa integral de capacitación técnica de alto impacto diseñado para derribar limitaciones impuestas por el entorno, convirtiendo a los niños en verdaderos agentes de cambio en sus comunidades rurales.
                  </p>
                </div>

                {/* Dynamic highlights grids */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                  <div className="p-4 rounded-xl border border-white/5 bg-white/5 flex items-start space-x-3">
                    <div className="p-2 bg-[#0E4EA8]/30 rounded-lg text-[#aec6ff]">
                      <Target className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-sm">Destino: NASA</h4>
                      <p className="text-xs text-slate-400 mt-1">Entrenamiento y simuladores de gravedad aeroespacial real en Florida, Cocoa Beach.</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl border border-white/5 bg-white/5 flex items-start space-x-3">
                    <div className="p-2 bg-[#FF7A00]/20 rounded-lg text-[#FF7A00]">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white text-sm">Destino: Disney</h4>
                      <p className="text-xs text-slate-400 mt-1">Inmersión lúdica y tecnológica enfocada en el diseño y la robótica detrás de las atracciones.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Custom interactive Kids Showcase (5 columns) */}
              <div className="lg:col-span-5 relative">
                <div className="p-6 sm:p-8 rounded-3xl border border-[#aec6ff]/10 bg-gradient-to-br from-[#0a1f3d] to-[#041026] relative overflow-hidden box-glow-blue space-y-6">
                  <div className="flex items-center space-x-2 text-[#FF7A00]">
                    <Compass className="w-5 h-5 animate-spin" style={{ animationDuration: '8s' }} />
                    <span className="text-xs font-mono font-bold tracking-wider uppercase">Foco de Transformación Rural</span>
                  </div>

                  <h3 className="font-display font-bold text-white text-xl sm:text-2xl">Compromiso Regional</h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-justify">
                    El Norte de Santander cuenta con una inmensa riqueza intelectual que carece de redes de apalancamiento tecnológico. Esta iniciativa proporciona los mentores y recursos para que el conocimiento retorne y se replique de manera indefinida.
                  </p>

                  <div className="p-4 rounded-xl bg-[#030d1d]/80 border border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-slate-400 block uppercase font-medium">Metodología</span>
                      <span className="text-white text-xs font-bold font-mono">Simulación de Vuelo Activa</span>
                    </div>
                    <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-mono rounded font-semibold border border-emerald-500/30">
                      Sostenible RSE
                    </span>
                  </div>

                  <button
                    onClick={() => scrollToSection('fases')}
                    className="w-full py-3.5 bg-[#0E4EA8] hover:bg-[#0E4EA8]/80 text-white font-bold text-xs rounded-xl tracking-wider uppercase transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Explorar 5 fases del programa</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* REVOLUTIONARY HIGHLIGHT: STUDENT PROFILES CAROUSEL */}
        <section className="py-20 border-t border-white/5 bg-[#030d1d]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <KidsShowcase />
          </div>
        </section>

        {/* SECTION 2: 5 FASES DE TRANSFORMACIÓN */}
        <section id="fases" className="py-24 border-t border-white/5 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-xs font-bold text-[#FF7A00] uppercase tracking-widest block">PROCESO METÓDICO</span>
              <h2 className="font-display font-extrabold text-white text-3xl sm:text-5xl tracking-tight leading-tight">
                5 Fases de Transformación
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Un camino minuciosamente diseñado para maximizar el aprendizaje, asegurar el retorno social del conocimiento y medir el cambio estructural en las escuelas rurales.
              </p>
            </div>

            {/* Interactive Phase Steps layout */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {PHASES_DATA.map((phase) => {
                const isActive = activeTab === phase.number;
                return (
                  <div
                    key={phase.number}
                    onClick={() => setActiveTab(phase.number)}
                    className={`p-6 rounded-2xl border transition-all duration-300 flex flex-col justify-between cursor-pointer space-y-4 hover:scale-[1.02] ${isActive
                      ? 'bg-gradient-to-br from-[#0E4EA8]/40 to-[#0c1f3c] border-[#aec6ff]/40 shadow-xl scale-[1.03] relative z-10'
                      : 'bg-[#061b3a]/30 border-white/5 opacity-80 hover:opacity-100 hover:bg-white/5'
                      }`}
                  >
                    <div className="space-y-3">
                      {/* Big beautiful index circles */}
                      <div className="flex items-center justify-between">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-mono font-bold text-sm ${isActive
                          ? 'bg-[#FF7A00] text-white box-glow-orange'
                          : 'bg-[#030d1d] text-slate-400'
                          }`}>
                          {phase.number}
                        </div>
                        {isActive && <Sparkles className="w-4 h-4 text-yellow-300 animate-spin" style={{ animationDuration: '10s' }} />}
                      </div>

                      <h3 className="font-display font-bold text-white text-lg tracking-tight">{phase.title}</h3>
                      <p className={`text-xs font-semibold uppercase tracking-wider ${isActive ? 'text-[#FF7A00]' : 'text-slate-400'}`}>
                        {phase.subtitle}
                      </p>
                    </div>

                    {isActive && (
                      <div className="text-xs text-slate-300 pt-3 border-t border-white/10 space-y-2 animate-fade-in">
                        <p className="text-[11px] leading-relaxed text-justify">{phase.description}</p>
                        <p className="font-mono text-[#aec6ff] text-[10px] mt-2">
                          <strong>ACTIVIDAD CLAVE:</strong> {phase.keyActivity}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Prompt banner under the phase selectors */}
            <div className="mt-8 p-4 rounded-xl bg-white/5 border border-white/5 text-center text-xs sm:text-sm text-slate-400">
              💡 <span className="text-slate-300 font-semibold">Tip interactivo:</span> Haz clic en cualquiera de las fases anteriores para expandir el currículo y ver el desglose de actividades.
            </div>
          </div>
        </section>

        {/* SECTION 3: IMPACTO QUE TRASCENDE */}
        <section id="impacto" className="py-24 border-t border-white/5 bg-[#030d1d]/40 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-xs font-bold text-[#FF7A00] uppercase tracking-widest block">RESULTADOS INTEGRALES</span>
              <h2 className="font-display font-extrabold text-white text-3xl sm:text-5xl tracking-tight leading-tight">
                Impacto que Trasciende
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                {
                  title: 'Vocaciones Científicas',
                  desc: 'Impulsamos el interés genuino por carreras de ingeniería, astrofísica y desarrollo de tecnología aeroespacial en niñas y niños de áreas desfavorecidas.',
                  icon: <Compass className="w-5 h-5 text-glow-orange" />
                },
                {
                  title: 'Experiencia Internacional',
                  desc: 'Expansión masiva de la visión de mundo y el panorama cultural de estudiantes que nunca habían salido de sus municipios de origen.',
                  icon: <Globe className="w-5 h-5 text-glow-blue" />
                },
                {
                  title: 'Desarrollo de Habilidades',
                  desc: 'Inmersión robusta en programación lógica, robótica autónoma, pensamiento computacional y oratoria de nivel directivo internacional.',
                  icon: <Award className="w-5 h-5 text-[#FF7A00]" />
                },
                {
                  title: 'Liderazgo Transformador',
                  desc: 'Los embajadores vuelven empoderados políticamente, convirtiéndose en referentes locales de superación personal de su región rural.',
                  icon: <Users className="w-5 h-5 text-[#aec6ff]" />
                },
                {
                  title: 'Multiplicación Colectiva',
                  desc: 'Efecto multiplicador del conocimiento en cascada, donde los becados dictan talleres a cientos de sus propios pares escolares en Colombia.',
                  icon: <Rocket className="w-5 h-5 text-yellow-500" />
                }
              ].map((factor, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl border border-white/5 bg-[#061b3a]/50 text-left space-y-4 hover:border-[#aec6ff]/25 hover:bg-[#0E4EA8]/10 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="p-3 bg-[#030d1d] rounded-xl inline-block w-fit text-slate-300">
                    {factor.icon}
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-display font-bold text-white text-sm sm:text-base">{factor.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed text-slate-300">
                      {factor.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* STATS: RESULTADOS ESPERADOS ANUALES */}
        <section className="py-24 border-t border-white/5 bg-transparent">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
              <div>
                <span className="text-xs font-bold text-[#FF7A00] uppercase tracking-widest block mb-2">Métricas de Éxito</span>
                <h2 className="font-display font-extrabold text-white text-3xl sm:text-4xl tracking-tight leading-none">
                  Resultados Esperados Anuales
                </h2>
              </div>
              <p className="text-slate-400 max-w-md text-xs sm:text-sm">
                Metas cuantitativas estrictas y audaces formuladas para medir la efectividad empírica del programa en el ecosistema regional.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

              {/* Direct beneficiary (4 cols) */}
              <div className="md:col-span-4 p-8 rounded-2xl border border-[#aec6ff]/10 bg-gradient-to-br from-[#0E4EA8]/10 to-transparent flex flex-col justify-between h-64 hover:border-[#aec6ff]/30 transition-all">
                <div>
                  <span className="text-xs text-slate-400 uppercase tracking-widest block font-bold">Inversión Directa</span>
                  <span className="font-display font-extrabold text-white text-6xl block mt-2 text-glow-blue">20</span>
                </div>
                <div>
                  <p className="font-semibold text-white text-sm sm:text-base">Niños beneficiados directamente</p>
                  <p className="text-xs text-slate-400 mt-1">Con becas de viaje, alimentación, visa, formación STEM y dotación total a perpetuidad.</p>
                </div>
              </div>

              {/* Indirect impact (8 cols) */}
              <div className="md:col-span-8 p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-[#FF7A00]/5 via-transparent to-transparent flex flex-col justify-between h-64 hover:border-[#FF7A00]/20 transition-all relative overflow-hidden">
                <div className="absolute top-4 right-4 text-slate-800 text-[10vw]">🛰️</div>
                <div className="relative z-10">
                  <span className="text-xs text-slate-400 uppercase tracking-widest block font-bold">Multiplicación en Escuelas</span>
                  <span className="font-display font-extrabold text-[#FF7A00] text-5xl sm:text-6xl block mt-2 text-glow-orange">10.000+</span>
                </div>
                <div className="relative z-10">
                  <p className="font-semibold text-white text-sm sm:text-base">Estudiantes impactados de forma indirecta</p>
                  <p className="text-xs text-slate-400 mt-1">Alcance indirecto logrado a través de réplicas en centros educativos locales de los municipios, ferias de ciencia guiadas y actividades pedagógicas comunitarias.</p>
                </div>
              </div>

              {/* Territorial coverage (4 cols) */}
              <div className="md:col-span-4 p-6 sm:p-8 rounded-2xl border border-white/5 bg-[#030d1d]/40 flex flex-col justify-between h-56 hover:border-[#aec6ff]/20 transition-all">
                <div>
                  <MapPin className="w-6 h-6 text-[#FF7A00]" />
                  <span className="font-display font-bold text-white text-4.5xl block mt-2">10+</span>
                </div>
                <div>
                  <p className="font-semibold text-white text-xs sm:text-sm">Municipios rurales representados</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Cobertura de la convocatoria integral garantizada en territorios vulnerables.</p>
                </div>
              </div>

              {/* Total STEM Hours (4 cols) */}
              <div className="md:col-span-4 p-6 sm:p-8 rounded-2xl border border-white/5 bg-[#030d1d]/40 flex flex-col justify-between h-56 hover:border-[#aec6ff]/20 transition-all">
                <div>
                  <BookOpen className="w-6 h-6 text-[#aec6ff]" />
                  <span className="font-display font-bold text-white text-4.5xl block mt-2">60 hrs</span>
                </div>
                <div>
                  <p className="font-semibold text-white text-xs sm:text-sm">Horas de formación STEM avanzada</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Talleres intensivos guiados antes del viaje espacial de forma obligatoria.</p>
                </div>
              </div>

              {/* Redes de embajadores (4 cols) */}
              <div className="md:col-span-4 p-6 sm:p-8 rounded-2xl border border-white/5 bg-[#030d1d]/40 flex flex-col justify-between h-56 hover:border-[#aec6ff]/20 transition-all">
                <div>
                  <Rocket className="w-6 h-6 text-yellow-500" />
                  <span className="font-display font-bold text-white text-4.5xl block mt-2">1 Red</span>
                </div>
                <div>
                  <p className="font-semibold text-white text-xs sm:text-sm">Ecosistema continuo de becas</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">De egresados aeroespaciales para acompañamiento directo en semilleros.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SECTION 5: INVERSIÓN (Detailed Interactive Budget) */}
        <section id="inversion" className="py-24 border-t border-white/5 bg-[#030d1d]/20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-xs font-bold text-[#FF7A00] uppercase tracking-widest block font-mono">FINANZAS ABIERTAS</span>
              <h2 className="font-display font-extrabold text-white text-3xl sm:text-5xl tracking-tight leading-tight">
                Inversión en el Futuro
              </h2>
            </div>

            <BudgetTable />
          </div>
        </section>

        {/* SECTION 6: CATEGORÍAS DE PATROCINIO */}
        <section id="patrocinios" className="py-24 border-t border-white/5 bg-transparent relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <span className="text-xs font-bold text-[#FF7A00] uppercase tracking-widest block font-mono">ALIANZAS DE RSE</span>
              <h2 className="font-display font-extrabold text-white text-3xl sm:text-5xl tracking-tight leading-tight">
                Categorías de Patrocinio
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Vincule hoy su marca corporativa al cambio y reciba exenciones tributarias especiales certificadas para deducción de renta en Colombia.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pt-6">
              {SPONSOR_TIERS.map((tier) => {
                const isPrincipal = tier.id === 'principal';
                return (
                  <div
                    key={tier.id}
                    className={`p-8 rounded-3xl border flex flex-col justify-between transition-all duration-300 relative ${tier.colorClass}`}
                  >
                    {isPrincipal && (
                      <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-[#FF7A00] to-[#FF8F26] text-white text-[10px] font-extrabold tracking-widest uppercase px-4 py-1.5 rounded-full shadow-lg border border-white/30 whitespace-nowrap">
                        {tier.badge}
                      </div>
                    )}

                    <div className="space-y-6">
                      <div>
                        <h3 className="font-display font-extrabold text-2xl text-white">{tier.name}</h3>
                        <div className="mt-2 flex items-baseline">
                          <span className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight">{tier.priceNumeric}</span>
                          <span className="text-xs text-slate-400 uppercase tracking-widest pl-2">COP</span>
                        </div>
                      </div>

                      <ul className="space-y-3.5 pt-4 border-t border-white/10">
                        {tier.benefits.map((benefit, bIdx) => (
                          <li key={bIdx} className="flex items-start text-xs sm:text-sm text-slate-300 leading-normal gap-2.5">
                            <CheckCircle2 className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isPrincipal ? 'text-[#FF7A00]' : 'text-[#aec6ff]'}`} />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-8">
                      <button
                        onClick={() => handleSelectTierForForm(tier.id)}
                        className={`w-full py-3.5 px-4 font-bold rounded-xl text-center text-xs tracking-wider uppercase transition-all duration-200 cursor-pointer active:scale-95 ${tier.btnStyle}`}
                      >
                        {tier.ctaText}
                      </button>
                      <p className="text-[10px] text-slate-500 text-center mt-2.5">
                        Donación 100% deducible de impuestos de renta.
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 7: PROPUESTA DE VALOR CORPORATIVA */}
        <section className="py-24 border-t border-white/5 bg-[#030d1d]/30 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <span className="text-xs font-bold text-[#FF7A00] uppercase tracking-widest block font-mono">RETORNO DEL PATROCINIO</span>
              <h2 className="font-display font-extrabold text-white text-3xl sm:text-4xl tracking-tight leading-tight">
                Propuesta de Valor Corporativa
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
              {[
                {
                  title: 'Posicionamiento',
                  desc: 'Alianza de marca ligada directamente a la excelencia educativa y la innovación tecnológica regional.',
                  icon: <TrendingUp className="w-5 h-5 text-glow-orange text-[#FF7A00]" />
                },
                {
                  title: 'Visibilidad',
                  desc: 'Presencia de alto valor en medios regionales, nacionales y clipping de prensa especializado del proyecto.',
                  icon: <Eye className="w-5 h-5 text-glow-blue text-[#aec6ff]" />
                },
                {
                  title: 'Impacto Social',
                  desc: 'Inversión de retorno verificable en los quintiles y municipios rurales de mayor marginalidad del Norte de Santander.',
                  icon: <Users className="w-5 h-5 text-emerald-400" />
                },
                {
                  title: 'RSE / ESG',
                  desc: 'Alineación con los Objetivos de Desarrollo Sostenible (ODS 4: Educación Calidad, ODS 10: Reducción Desigualdades).',
                  icon: <Shield className="w-5 h-5 text-yellow-300" />
                },
                {
                  title: 'Legado Sostenible',
                  desc: 'Huella permanente en el desarrollo a largo plazo de niños que retornan motivados a transformar su pueblo.',
                  icon: <Rocket className="w-5 h-5 text-purple-400" />
                }
              ].map((pillar, pIdx) => (
                <div
                  key={pIdx}
                  className="text-center space-y-3.5 bg-[#061b3a]/40 border border-white/5 rounded-2xl p-6 hover:border-[#aec6ff]/20 transition-all duration-300"
                >
                  <div className="mx-auto w-12 h-12 rounded-xl bg-[#030d1d] border border-white/10 flex items-center justify-center">
                    {pillar.icon}
                  </div>
                  <h4 className="font-display font-bold text-white text-sm sm:text-base">{pillar.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Epic Quote Banner */}
            <div className="mt-20 p-8 sm:p-12 rounded-3xl border border-dashed border-[#FF7A00]/35 bg-gradient-to-r from-[#FF7A00]/5 to-transparent text-center max-w-4xl mx-auto space-y-4">
              <Quote className="w-8 h-8 text-[#FF7A00] mx-auto opacity-75" />
              <p className="text-xl sm:text-2xl text-slate-200 italic font-medium leading-relaxed max-w-3xl mx-auto">
                "No podemos cambiar el lugar donde nacimos, pero sí el destino hacia donde queremos llegar."
              </p>
              <p className="font-mono text-xs text-slate-400 uppercase tracking-widest">
                Juntos podemos llevar a 20 niños rurales de Norte de Santander a las estrellas.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 8: ¿LISTO PARA TRANSFORMAR EL FUTURO? & FORM */}
        <section id="formulario" className="py-24 border-t border-white/5 bg-[#030d1d]/50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

              {/* Form Intro (6 columns) */}
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-bold text-[#FF7A00] uppercase tracking-widest block">HAZ PARTE DEL VIAJE</span>
                <h2 className="font-display font-extrabold text-white text-3xl sm:text-5xl tracking-tight leading-tight">
                  ¿Listo para transformar <br />
                  <span className="text-[#aec6ff]">el porvenir regional?</span>
                </h2>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-justify">
                  Únete a nosotros como patrocinador y sea el motor tecnológico que impulse el talento nortesantandereano directo a la NASA. Brinda a nuestros niños una oportunidad irrepetible en su vida que servirá de inspiración y desarrollo sostenible a todo su pueblo natal.
                </p>

                {/* Direct Telephone contact channel */}
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                  <p className="text-xs text-slate-400 font-mono uppercase tracking-wider">Atención directa e inmediata de relaciones públicas:</p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex items-center space-x-3 bg-[#030d1d] p-3 rounded-xl border border-white/10 flex-1">
                      <Phone className="w-5 h-5 text-[#FF7A00]" />
                      <div className="min-w-0">
                        <span className="text-[10px] text-slate-400 block font-medium uppercase">Teléfono / WhatsApp</span>
                        <a href="tel:+573015512810" className="text-white text-sm font-bold block truncate hover:text-[#FF7A00] transition-colors">
                          +57 301 551 2810
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3 bg-[#030d1d] p-3 rounded-xl border border-white/10 flex-1">
                      <Mail className="w-5 h-5 text-[#aec6ff]" />
                      <div className="min-w-0">
                        <span className="text-[10px] text-slate-400 block font-medium uppercase">Correo Directo</span>
                        <a href="mailto:alianzas@edf.org" className="text-white text-sm font-bold block truncate hover:text-[#aec6ff] transition-colors">
                          alianzas@edf.org
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 text-xs text-slate-400">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" />
                    <span>Nuestros asesores están disponibles de lunes a viernes: 8:00 AM - 6:30 PM (COT).</span>
                  </div>
                </div>
              </div>

              {/* Interactive Sponsor Form (6 columns) */}
              <div className="lg:col-span-6">
                <SponsorForm
                  selectedTierId={selectedTierId}
                  onTierChange={(tierId) => setSelectedTierId(tierId)}
                />
              </div>

            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-[#030d1d] border-t border-white/10 py-16 text-slate-400 text-xs sm:text-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">

              {/* Col 1: Logo & Vision */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 bg-[#0E4EA8] rounded-lg">
                    <Rocket className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <span className="font-display font-extrabold text-white text-sm tracking-wider block">EMBAJADORES</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest block font-medium">Del Futuro</span>
                  </div>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed text-justify">
                  Liderando el cambio tecnológico y educativo desde el Norte de Santander para el mundo entero. Un proyecto con auditoría radical y transparencia fiscal garantizada.
                </p>
              </div>

              {/* Col 2: Quick navigation */}
              <div>
                <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4">Enlaces Rápidos</h4>
                <ul className="space-y-2 text-xs">
                  {['mision', 'fases', 'impacto', 'inversion', 'patrocinios'].map((sec) => (
                    <li key={sec}>
                      <button
                        onClick={() => scrollToSection(sec)}
                        className="hover:text-white transition-colors cursor-pointer text-left block capitalize"
                      >
                        {sec === 'mision' ? 'La Misión' : sec === 'inversion' ? 'Inversión Total' : sec}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Col 3: Legal stuff */}
              <div>
                <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4">Legal & Transparencia</h4>
                <ul className="space-y-2 text-xs">
                  <li><a href="#mision" className="hover:text-white transition-colors">Políticas de Privacidad</a></li>
                  <li><a href="#mision" className="hover:text-white transition-colors">Términos y Condiciones de Donación</a></li>
                  <li><a href="#mision" className="hover:text-white transition-colors">Certificaciones Tributarias RSE</a></li>
                  <li><a href="#mision" className="hover:text-white transition-colors font-semibold text-[#aec6ff]">Doc. de Constitución Oficial (PDF)</a></li>
                </ul>
              </div>

              {/* Col 4: Urgent contact */}
              <div className="space-y-3">
                <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-2">Contacto Directo</h4>
                <div className="flex items-center space-x-2 text-xs">
                  <MapPin className="w-4 h-4 text-[#FF7A00]" />
                  <span>Cúcuta, Norte de Santander</span>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <Phone className="w-4 h-4 text-[#aec6ff]" />
                  <a href="tel:+573015512810" className="hover:text-white transition-colors">+57 301 551 2810</a>
                </div>
                <div className="flex items-center space-x-2 text-xs">
                  <Mail className="w-4 h-4 text-[#aec6ff]" />
                  <a href="mailto:alianzas@edf.org" className="hover:text-white transition-colors">alianzas@edf.org</a>
                </div>
              </div>

            </div>

            {/* Copyright notice */}
            <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
              <p>© 2026 Embajadores del Futuro. Todos los derechos reservados. Nit: 901.324.551-0</p>
              <div className="flex space-x-4">
                <span className="hover:text-slate-400 cursor-pointer">Facebook</span>
                <span className="hover:text-slate-400 cursor-pointer">LinkedIn</span>
                <span className="hover:text-slate-400 cursor-pointer">Instagram</span>
              </div>
            </div>

          </div>
        </footer>
      </div>
    </>
  );
}
