import { Student, Phase, SponsorTier, BudgetItem } from './types';

export const STUDENTS_DATA: Student[] = [
  {
    id: 'student-1',
    name: 'Yurley Valentina',
    age: 12,
    municipio: 'Salazar de Las Palmas',
    dream: 'Estudiar Astrofísica y diseñar el próximo telescopio espacial colombiano.',
    quote: '"Quiero mirar más allá de las montañas de mi vereda y descubrir qué secretos guardan las galaxias lejanas."',
    avatar: '👩‍🚀',
    stemInterest: 'Robótica y Mecánica Orbital'
  },
  {
    id: 'student-2',
    name: 'Mateo Sebastían',
    age: 13,
    municipio: 'Tibú',
    dream: 'Convertirse en ingeniero aeroespacial para construir cohetes propulsados por energías verdes.',
    quote: '"En Tibú hay mucha energía, pero yo quiero usar la ciencia para que esa energía nos lleve hasta la atmósfera y más allá."',
    avatar: '👨‍🚀',
    stemInterest: 'Propulsión Sostenible y Física'
  },
  {
    id: 'student-3',
    name: 'Danna Sofía',
    age: 11,
    municipio: 'Mutiscua',
    dream: 'Diseñar módulos de bio-cultivos para la supervivencia humana a largo plazo en Marte.',
    quote: '"En Mutiscua cultivamos la tierra más fértil. Mi sueño es aprender cómo cultivar alimentos en el suelo rojo de Marte para los astronautas."',
    avatar: '🛰️',
    stemInterest: 'Astrobiología e Ingeniería Agrícola'
  },
  {
    id: 'student-4',
    name: 'Juan Esteban',
    age: 14,
    municipio: 'Ábrego',
    dream: 'Trabajar en Mission Control de la NASA gestionando telecomunicaciones de satélites de exploración profunda.',
    quote: '"La señal a veces se cae en el campo, por eso quiero aprender de comunicaciones cuánticas para conectar a la Tierra con las misiones en el espacio profundo."',
    avatar: '📡',
    stemInterest: 'Telecomunicaciones y Software Espacial'
  }
];

export const PHASES_DATA: Phase[] = [
  {
    number: 1,
    title: 'Convocatoria',
    subtitle: 'Talento Rural',
    description: 'Selección rigurosa y transparente de 20 talentos excepcionales de escuelas públicas en zonas rurales del Norte de Santander, evaluando su curiosidad científica, temperamento resolutivo y pasión STEM.',
    keyActivity: 'Pruebas de aptitud lógica, entrevistas comunitarias y retos prácticos de diseño de baja fidelidad en municipios.'
  },
  {
    number: 2,
    title: 'Formación STEM',
    subtitle: 'Nivelación Avanzada',
    description: '60 horas de entrenamiento inmersivo presencial y virtual en ciencias aeroespaciales, programación de microcontroladores, robótica aplicada, oratoria y trabajo en equipo inter-disciplinar.',
    keyActivity: 'Desarrollo de un mini-satélite (CanSat) y talleres de simulación de misión espacial por expertos nacionales.'
  },
  {
    number: 3,
    title: 'Misión Internacional',
    subtitle: 'Vuelo al Kennedy Space Center',
    description: 'Inmersión total de 5 días en Cocoa Beach, Florida, operando simuladores del Kennedy Space Center de la NASA. Los estudiantes entrenan bajo las directrices del programa Astronaut Training Experience (ATX).',
    keyActivity: 'Simulación de acoplamiento orbital, caminata marciana con baja gravedad, charlas con ingenieros de la NASA y visita técnica a Disney World.'
  },
  {
    number: 4,
    title: 'Multiplicación',
    subtitle: 'El Retorno Social',
    description: 'Cada uno de los 20 embajadores lidera ferias y charlas de divulgación en sus municipios y escuelas nativas, sembrando la semilla de la exploración espacial en sus comunidades de origen.',
    keyActivity: 'Talleres prácticos liderados por los niños (Peer-to-Peer) impactando a un mínimo de 500 compañeros cada uno.'
  },
  {
    number: 5,
    title: 'Red de Embajadores',
    subtitle: 'Mentores del Mañana',
    description: 'Acompañamiento post-viaje con becas educativas, vinculación a semilleros universitarios de investigación aeroespacial colombiana y monitoreo psicológico de excelencia académica a largo plazo.',
    keyActivity: 'Acceso a tutorías STEM continuas, hardware de desarrollo gratuito y pre-ingreso a programas universitarios.'
  }
];

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    id: 'plata',
    name: 'Plata',
    priceCOP: 5000000,
    priceNumeric: '$5M COP',
    benefits: [
      'Presencia destacada del logotipo del patrocinador en el sitio web de la misión.',
      'Menciones públicas de agradecimiento en todas las redes sociales del proyecto.',
      'Reconocimiento en el evento institucional de clausura y graduación de los embajadores.',
      'Kit de medios corporativo listo con fotografías libres de derechos para uso en el informe de sostenibilidad de la empresa.'
    ],
    ctaText: 'Vincularse como Plata',
    colorClass: 'border-slate-500 hover:border-slate-400 bg-slate-900/40 text-slate-200',
    btnStyle: 'bg-transparent border border-slate-400 text-slate-100 hover:bg-slate-800'
  },
  {
    id: 'principal',
    name: 'Principal',
    badge: 'EXCLUSIVO SECTORIAL',
    priceCOP: 15000000,
    priceNumeric: '$15M COP',
    benefits: [
      'Exclusividad sectorial única (ninguna otra marca de su industria figurará como patrocinador).',
      'Logotipo principal impreso en la manga o torso del uniforme oficial de astronauta de la delegación.',
      'Ponencia máster exclusiva y espacio comercial directo en el evento institucional de cierre de la misión.',
      'Presencia activa del logo y mención de marca en todas las piezas audiovisuales y clips de video estilo documental.',
      'Reconocimiento preferencial y envío del informe de impacto social certificado auditado por el ente rector.'
    ],
    ctaText: 'Vincularse como Principal',
    colorClass: 'border-energy-orange/70 hover:border-energy-orange bg-opacity-20 bg-energy-orange/5 text-orange-200 ring-2 ring-energy-orange/20 scale-105 shadow-2xl',
    btnStyle: 'bg-energy-orange hover:bg-energy-dark text-white shadow-lg shadow-energy-orange/20'
  },
  {
    id: 'oro',
    name: 'Oro',
    priceCOP: 10000000,
    priceNumeric: '$10M COP',
    benefits: [
      'Logotipo de la empresa impreso en la gorra y kit oficial de viaje de todos los embajadores.',
      'Invitación y visita exclusiva VIP a las jornadas de formación avanzada STEM en Cúcuta.',
      'Co-branding directo en las cajas y materiales de los kits robóticos entregados a las escuelas.',
      'Mención explícita en todos los comunicados oficiales de prensa enviados a medios nacionales.',
      'Certificación oficial deducible de impuestos expedida por la fundación aliada.'
    ],
    ctaText: 'Vincularse como Oro',
    colorClass: 'border-yellow-600/70 hover:border-yellow-500 bg-yellow-950/20 text-yellow-100',
    btnStyle: 'bg-transparent border border-yellow-500 text-yellow-300 hover:bg-yellow-950/40'
  }
];

export const BUDGET_DATA: BudgetItem[] = [
  {
    id: 'budget-1',
    concept: 'Tiquetes Aéreos Internacionales',
    costCOP: 60000000,
    costString: '$60.000.000',
    tooltip: 'Vuelos internacionales de ida y de regreso Cúcuta-Bogotá-Miami-Orlando para los 20 niños y sargentos escolares autorizados.'
  },
  {
    id: 'budget-2',
    concept: 'Alojamiento y Logística',
    costCOP: 50000000,
    costString: '$50.000.000',
    tooltip: '6 noches de alojamiento corporativo para toda la delegación en hotel seleccionado cerca de Cocoa Beach con transporte privado.'
  },
  {
    id: 'budget-3',
    concept: 'Alimentación Completa',
    costCOP: 40000000,
    costString: '$40.000.000',
    tooltip: 'Desayunos, almuerzos, cenas balanceadas diarias y refrigerios hidratantes diseñados para las intensas jornadas de entrenamiento.'
  },
  {
    id: 'budget-4',
    concept: 'Entradas Parques y Centros Espaciales',
    costCOP: 45000000,
    costString: '$45.000.000',
    tooltip: 'Entradas full-experience de 2 días al Kennedy Space Center Visitor Complex, programa ATX completo y pases guiados a parques temáticos.'
  },
  {
    id: 'budget-5',
    concept: 'Seguros Médicos y Visas',
    costCOP: 25000000,
    costString: '$25.000.000',
    tooltip: 'Póliza médica internacional integral sin deducible y tasas consulares y logísticas de acompañamiento de visas ante la Embajada de USA.'
  },
  {
    id: 'budget-6',
    concept: 'Formación STEM (60 horas)',
    costCOP: 30000000,
    costString: '$30.000.000',
    tooltip: 'Instructores especializados, licencias de software, equipos electrónicos de desarrollo de mini-satélites y material didáctico.'
  },
  {
    id: 'budget-7',
    concept: 'Kits y Dotación Oficial',
    costCOP: 20000000,
    costString: '$20.000.000',
    tooltip: 'Uniformes oficiales de piloto de la misión bordados, chaquetas con parches, calzado ergonómico, mochilas avanzadas y termos.'
  },
  {
    id: 'budget-8',
    concept: 'Transportes Locales (USA)',
    costCOP: 20000000,
    costString: '$20.000.000',
    tooltip: 'Bus privado climatizado de uso exclusivo para traslados constantes aeropuerto, hoteles, centro espacial y parques de Orlando.'
  },
  {
    id: 'budget-9',
    concept: 'Gastos Administrativos y Difusión',
    costCOP: 10000000,
    costString: '$10.000.000',
    tooltip: 'Papelería, gastos notariales, trámites de permisos de menores, fotografía profesional, video biográfico y materiales comunitarios.'
  }
];
