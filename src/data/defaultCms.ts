import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'vlm-v2',
  updatedAt: '2026-12-27T17:15:00.000Z',
  theme: {
    primaryColor: '#D65808',
    primaryDarkColor: '#AD4404',
    accentColor: '#F47920',
    lightGreenColor: '#FDBA74',
    darkSurfaceColor: '#141518',
    darkCardColor: '#1F2024',
  },
  business: {
    businessName: 'Varner Land Management',
    shortName: 'Varner Land Management',
    brandMonogram: 'VLM',
    ownerName: 'David Varner',
    assistantName: 'Hannah',
    primaryKeyword: {
      en: 'Forestry Mulching, Land Clearing & Site Prep',
      es: 'Triturado Forestal, Desmonte y Preparación de Terrenos',
    },
    cityState: 'Jacksonville, FL',
    serviceArea:
      'Duval, St. Johns, Clay & Nassau Counties — Jacksonville, Ponte Vedra, St. Augustine, Yulee, Callahan, Middleburg, Orange Park, Fernandina Beach, Mandarin, Arlington & San Pablo',
    serviceCities: [
      'Jacksonville, FL',
      'Ponte Vedra, FL',
      'St. Augustine, FL',
      'Yulee, FL',
      'Middleburg, FL',
      'Orange Park, FL',
    ],
    phone: '(904) 899-2980',
    phoneHref: 'tel:+19048992980',
    email: 'info@varnerland.com',
    operatingHours: {
      en: 'Mon – Sun 8:00 AM – 6:00 PM · Licensed & Insured · Free Estimates',
      es: 'Lun – Dom 8:00 AM – 6:00 PM · Con Licencia y Seguro · Cotizaciones Gratis',
    },
    googleRating: 5.0,
    googleReviewCount: 9,
    googleRatingLabel: {
      en: '5.0★ Rated on Google · Jacksonville & NE Florida · Licensed & Insured',
      es: '5.0★ en Google · Jacksonville y Noreste de Florida · Con Licencia y Seguro',
    },
    logoUrl: '/assets/vlm/logo.png',
    heroImageUrl: '/assets/vlm/hero.jpg',
    assistantAvatarUrl: '/assets/vlm/hannah-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Standard residential lot, fence line or stump & brush clearing',
        subtitleEs: 'Lote residencial estándar, linderos o desbroce y tocones',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Double residential lot clearing, forestry mulching or homesite pad',
        subtitleEs: 'Doble lote residencial, triturado forestal o plataforma para vivienda',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre forestry mulching, underbrush clearing & stump removal',
        subtitleEs: 'Triturado forestal completo, limpieza de maleza y extracción de cepas',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Estate parcel, wooded acreage, pasture or build-ready site prep',
        subtitleEs: 'Parcela amplia, terreno boscoso, potrero o preparación para obra',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Timber tracts, ranches, HOAs & commercial sites',
        subtitleEs: 'Descuento multi-acre · Fincas, ranchos, asociaciones y lotes comerciales',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush, Tall Grass & Small Saplings',
        labelEs: 'Maleza Ligera, Pasto Alto y Brotes',
        descriptionEn: 'Overgrown fields, tall weeds, briars & scattered young growth',
        descriptionEs: 'Campos crecidos, maleza ligera, hierba alta y brotes dispersos',
        fixedRates: {
          '0.25': [1100, 1350],
          '0.50': [1350, 1750],
          '1.00': [1800, 2300],
          '2.00': [3200, 4100],
        },
        perAcreRange: [1550, 1950],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Saw Palmetto, Gallberry & Pine Flatwoods Brush',
        labelEs: 'Palma Sierra, Matorral y Sotobosque de Pino',
        descriptionEn: 'Classic Northeast Florida thick palmettos, vines, scrub oaks & saplings',
        descriptionEs: 'Vegetación densa del noreste de Florida con palma sierra y enredaderas',
        fixedRates: {
          '0.25': [1250, 1600],
          '0.50': [1600, 2100],
          '1.00': [2250, 2950],
          '2.00': [4100, 5200],
        },
        perAcreRange: [1950, 2500],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Large Stumps & Storm Blowdowns',
        labelEs: 'Arboleda Densa, Tocones Grandes y Tormentas',
        descriptionEn: 'Dense hardwood canopy, thick pine timber, deep stumps & downed trees',
        descriptionEs: 'Arboleda cerrada, pinos gruesos, cepas profundas y árboles caídos',
        fixedRates: {
          '0.25': [1450, 1900],
          '0.50': [1950, 2550],
          '1.00': [2850, 3650],
          '2.00': [5250, 6750],
        },
        perAcreRange: [2550, 3300],
      },
    ],
    addons: [
      {
        id: 'stump-grinding',
        icon: 'disc',
        price: 550,
        labelEn: 'Excavator Stump & Root Extraction',
        labelEs: 'Extracción y Triturado de Tocones',
        descriptionEn: 'Deep stump removal or commercial grinding for clean foundation pads & lawns',
        descriptionEs: 'Retiro profundo de cepas y raíces para desplante de losas y jardines',
      },
      {
        id: 'finish-grading',
        icon: 'shovel',
        price: 600,
        labelEn: 'Build-Pad & Drainage Swale Grading',
        labelEs: 'Nivelación de Terreno y Drenaje',
        descriptionEn: 'Laser-level rough grading, driveway crowning & backyard drainage contouring',
        descriptionEs: 'Nivelación fina para construcción, accesos y escurrimiento pluvial',
      },
      {
        id: 'fire-buffer',
        icon: 'wrench',
        price: 650,
        labelEn: 'Perimeter Firebreak & Fence Corridor',
        labelEs: 'Brecha Cortafuegos y Lindero de Cerca',
        descriptionEn: '30-ft defensible wildfire line or clean straight perimeter boundary pass',
        descriptionEs: 'Franja cortafuegos de 30 pies o corredor recto para instalación de cercas',
      },
      {
        id: 'debris-hauling',
        icon: 'truck',
        price: 650,
        labelEn: 'Heavy Storm Debris & Log Haul-Off',
        labelEs: 'Retiro de Troncos y Escombro por Tormenta',
        descriptionEn: 'Grapple loading and dump-trailer removal of fallen pines, logs & heavy debris',
        descriptionEs: 'Carga con garra y retiro de troncos caídos y restos de huracán',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Varner Land Management, LLC · Jacksonville & NE Florida',
        es: 'Varner Land Management, LLC · Jacksonville y Noreste de Florida',
      },
      licensedLabel: {
        en: 'Licensed & Insured · Duval, St. Johns, Clay & Nassau',
        es: 'Con Licencia y Seguro · Duval, St. Johns, Clay y Nassau',
      },
      spanishBadge: {
        en: 'Forestry Mulching & Site Prep',
        es: 'Triturado Forestal y Obra Civil',
      },
      subheadline: {
        en: 'Heavy-duty forestry mulching, full lot & land clearing, excavation, stump removal, precision grading, and storm debris cleanup across Jacksonville, Ponte Vedra, Yulee, Middleburg, Orange Park & St. Augustine. Fast turnaround backed by David Varner and commercial tracked equipment.',
        es: 'Triturado forestal de uso pesado, desmonte completo de lotes, excavación, extracción de tocones, nivelación de precisión y limpieza tras tormentas en Jacksonville, Ponte Vedra, Yulee, Middleburg, Orange Park y St. Augustine. Atención directa y maquinaria pesada sobre orugas.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (904) 899-2980',
        es: 'Llamar (904) 899-2980',
      },
      serviceAreaPrefix: {
        en: 'Serving Duval, St. Johns, Clay & Nassau Counties',
        es: 'Sirviendo Condados Duval, St. Johns, Clay y Nassau',
      },
      formTitle: {
        en: 'Request Your Free On-Site Estimate',
        es: 'Solicita Tu Cotización Gratis en Sitio',
      },
      formSubtitle: {
        en: 'Send David Varner and the Varner Land Management crew your parcel details — or call (904) 899-2980!',
        es: 'Envía los detalles de tu propiedad a David Varner y al equipo de Varner Land Management — ¡o llama al (904) 899-2980!',
      },
    },
    estimator: {
      kicker: {
        en: 'Instant Ballpark Pricing · Northeast Florida',
        es: 'Presupuestos Claros · Noreste de Florida',
      },
      title: {
        en: 'Varner Land Management Lot Estimator',
        es: 'Calculadora de Triturado y Limpieza',
      },
      subtitle: {
        en: 'Estimate forestry mulching, lot clearing, stump removal, finish grading, or storm debris haul-off across Jacksonville, Ponte Vedra, St. Augustine, Yulee & Middleburg.',
        es: 'Calcula tu proyecto de triturado forestal, limpieza de lotes, extracción de cepas, nivelación o retiro tras tormentas en Jacksonville, Ponte Vedra, St. Augustine, Yulee y Middleburg.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Saw palmetto density, timber diameter, wet spots, and grading targets are confirmed during David’s free on-site walkthrough.',
        es: 'Cifras preliminares de referencia. La densidad de palma sierra, grosor de árboles y metas de nivelación se confirman durante la visita gratuita de David.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free Site Evaluation',
        es: 'Solicita Tu Evaluación Gratuita',
      },
      lockFormSubtitle: {
        en: 'Send this ballpark range directly to David Varner and the Varner Land Management team to schedule your walkthrough.',
        es: 'Envía este rango preliminar directamente a David Varner y al equipo de Varner Land Management para agendar tu visita.',
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Sun 8 AM – 6 PM · Jacksonville & NE Florida',
        es: 'Lun – Dom 8 AM – 6 PM · Jacksonville y Noreste de Florida',
      },
      title: {
        en: 'Schedule Your Free Property Walkthrough',
        es: 'Agenda Tu Inspección Gratuita',
      },
      subtitle: {
        en: 'Pick a time for David Varner to walk your parcel, review forestry mulching or site-prep goals, and provide a transparent written estimate.',
        es: 'Elige un horario para que David Varner recorra tu terreno, revise tus objetivos de triturado o preparación de obra y te entregue un presupuesto claro.',
      },
    },
    services: {
      kicker: {
        en: '6 Specialized Services · Commercial Tracked Equipment',
        es: '6 Especialidades · Maquinaria Pesada Sobre Orugas',
      },
      title: {
        en: 'Forestry Mulching, Land Clearing & Site Prep',
        es: 'Triturado Forestal, Desmonte y Preparación de Sitios',
      },
      subtitle: {
        en: 'Equipped with heavy tracked forestry mulchers, high-flow skid steers, excavators, stump grinders, and brush grapples for residential lots, acreage, and commercial parcels.',
        es: 'Equipados con trituradoras forestales sobre orugas, minicargadores de alto flujo, excavadoras, destoconadoras y garras hidráulicas para lotes residenciales, fincas y terrenos comerciales.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: '12 Project Highlights · Jacksonville & Northeast Florida',
        es: '12 Trabajos Reales · Jacksonville y Noreste de Florida',
      },
      title: {
        en: 'See Varner Land Management in Action',
        es: 'Nuestra Maquinaria y Proyectos en Acción',
      },
      subtitle: {
        en: 'Twelve real Northeast Florida field highlights featuring heavy tracked forestry mulching, selective lot clearing, retention pond excavation, build-pad grading, fence corridors, and storm cleanup.',
        es: 'Doce fotografías de trabajos en el noreste de Florida mostrando triturado forestal pesado, desmonte selectivo, excavación de estanques, nivelación de terrenos, linderos y limpieza de tormentas.',
      },
    },
    reviews: {
      kicker: {
        en: '5.0★ Rated on Google · Trusted Across NE Florida',
        es: '5.0★ en Google · Confianza en el Noreste de Florida',
      },
      title: {
        en: 'What Jacksonville & NE Florida Clients Say',
        es: 'Lo Que Dicen Nuestros Clientes en el Noreste de Florida',
      },
      subtitle: {
        en: 'Homeowners, custom builders, and acreage landowners across Duval, St. Johns, Clay, and Nassau Counties trust David Varner for fast response times, crisp mulched finishes, and reliable scheduling.',
        es: 'Propietarios, constructores y dueños de parcelas en Duval, St. Johns, Clay y Nassau recomiendan a David Varner por su respuesta rápida, acabado limpio y puntualidad.',
      },
      leaveReviewNote: {
        en: 'Worked with David Varner & Varner Land Management? Read reviews on Google and follow our latest field updates on Facebook & Instagram.',
        es: '¿Trabajaste con David Varner y Varner Land Management? Lee reseñas en Google y síguenos en Facebook e Instagram.',
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Forestry Mulching, Lot Clearing & Site Prep FAQ',
        es: 'Preguntas Sobre Triturado Forestal y Limpieza',
      },
      subtitle: {
        en: 'Straightforward answers on Varner Land Management, service coverage across Greater Jacksonville, saw palmetto & pine mulching, build-pad grading, and free on-site estimates.',
        es: 'Respuestas claras sobre Varner Land Management, cobertura en Jacksonville y alrededores, triturado de palma sierra, nivelación para construcción y cotizaciones gratuitas.',
      },
    },
    footer: {
      tagline: {
        en: 'Varner Land Management, LLC — Heavy-duty forestry mulching, residential & commercial land clearing, excavation, stump removal, precision grading & storm debris cleanup based in Jacksonville, FL 32225.',
        es: 'Varner Land Management, LLC — Especialistas en triturado forestal pesado, limpieza residencial y comercial de terrenos, excavación, extracción de cepas, nivelación y limpieza por tormentas desde Jacksonville, FL 32225.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Hannah with Varner Land Management in Jacksonville, FL. Ask me about heavy forestry mulching, lot clearing, grading, ballpark pricing, or booking a free walkthrough with David Varner!",
      welcomeEs:
        '¡Hola! Soy Hannah de Varner Land Management en Jacksonville, FL. Pregúntame sobre triturado forestal, limpieza de terrenos, nivelación, precios aproximados o agenda una visita gratis con David Varner.',
      extraInstructions:
        'You are Hannah, the friendly bilingual virtual assistant for Varner Land Management (Varner Land Management, LLC) based at 11440 Sugar Maple Pl S, Jacksonville, FL 32225. Owner / Lead Operator: David Varner. Licensed & Insured. Free on-site estimates. Phone: (904) 899-2980. Email: info@varnerland.com. Hours: Mon–Sun 8:00 AM – 6:00 PM. Google Business: https://share.google/zzJVwTXJCpWytcloY. Facebook: https://www.facebook.com/VarnerLand/. Instagram: https://www.instagram.com/varnerland/. Service Area: Duval, St. Johns, Clay & Nassau Counties — Jacksonville, Ponte Vedra, St. Augustine, Yulee, Callahan, Middleburg, Orange Park, Fernandina Beach, Mandarin, Arlington, San Pablo & Baldwin. Equipment & Services: Heavy-duty tracked forestry mulchers (Prentice & Shearex class high-output mulching plus high-flow skid steers), complete lot & land clearing, saw palmetto & pine flatwoods underbrush reduction, excavator stump extraction & pond/drainage work, laser-level site prep & build-pad grading, perimeter fence-line & firebreak corridors, and grapple storm debris cleanup. Estimator ballpark figures: Minimum mobilization $1,100; 1/4 acre ~$1,100–$1,900, 1/2 acre ~$1,350–$2,550, 1 acre ~$1,800–$3,650, 2 acres ~$3,200–$6,750, 5+ acres get a 12% bulk discount ($1,550–$3,300/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Heavy-Duty Forestry Mulching',
      titleEs: 'Triturado Forestal de Uso Pesado',
      summaryEn:
        'Commercial tracked forestry mulchers shred thick Northeast Florida saw palmetto, gallberry, saplings, vines, and dense pine underbrush into a clean, walkable organic mulch bed in one pass.',
      summaryEs:
        'Nuestras trituradoras forestales sobre orugas pulverizan palma sierra densa, matorral, enredaderas y brotes de pino convirtiéndolos en mantillo orgánico limpio en una sola pasada.',
      highlightsEn: [
        'Preserves mature live oaks, magnolias & keeper pines',
        'No burn piles, no permits for burning & zero soil stripping',
        'Walkable chip blanket slows weed regrowth & erosion',
      ],
      highlightsEs: [
        'Conserva robles maduros, magnolias y pinos seleccionados',
        'Sin pilas de quema, sin humo y sin dañar la capa fértil',
        'El mantillo orgánico frena la maleza nueva y la erosión',
      ],
    },
    {
      id: 'lot-land-clearing',
      number: '02',
      icon: 'layers',
      titleEn: 'Complete Lot & Homesite Clearing',
      titleEs: 'Desmonte y Limpieza de Lotes',
      summaryEn:
        'Selective or full clearing for custom homesites, pole barns, driveways, and commercial parcels across Jacksonville, Ponte Vedra, Yulee, Middleburg, and St. Augustine.',
      summaryEs:
        'Desmonte selectivo o total para viviendas personalizadas, cobertizos, accesos y parcelas comerciales en Jacksonville, Ponte Vedra, Yulee, Middleburg y St. Augustine.',
      highlightsEn: [
        'Cleared sightlines ready for surveyors & builders',
        'Protects marked specimen hardwoods around your footprint',
        'Fast turnaround so construction stays on schedule',
      ],
      highlightsEs: [
        'Terreno despejado listo para topografía y constructores',
        'Protege los árboles señalados alrededor de la obra',
        'Respuesta rápida para que tu proyecto no se retrase',
      ],
    },
    {
      id: 'excavation-stumps',
      number: '03',
      icon: 'shovel',
      titleEn: 'Excavation, Root Raking & Stump Removal',
      titleEs: 'Excavación y Extracción de Tocones',
      summaryEn:
        'Tracked excavators and heavy root rakes extract buried stumps, massive root balls, and organic muck cleanly while digging drainage swales, culverts, and retention ponds.',
      summaryEs:
        'Excavadoras sobre orugas y rastrillos pesados extraen cepas enterradas y raíces gruesas dejando el suelo listo para cimentación, además de zanjas, alcantarillas y estanques.',
      highlightsEn: [
        'Complete root-ball extraction for slab foundations & pools',
        'Pond digging, retention swales & culvert installation',
        'Commercial stump grinding for finished residential lawns',
      ],
      highlightsEs: [
        'Extracción completa de raíces para losas y albercas',
        'Excavación de estanques, canales y drenaje pluvial',
        'Destoconado comercial limpio para patios residenciales',
      ],
    },
    {
      id: 'grading-site-prep',
      number: '04',
      icon: 'wrench',
      titleEn: 'Precision Grading & Site Preparation',
      titleEs: 'Nivelación de Precisión y Terracería',
      summaryEn:
        'Smooth box-blade leveling, laser-checked pad prep, driveway crowning, and runoff grading tailored for sandy and sloped terrain throughout Duval, Clay, and St. Johns Counties.',
      summaryEs:
        'Nivelación fina, conformación de plataformas constructivas, bombeo de caminos y control de escurrimientos adaptados al suelo arenoso del noreste de Florida.',
      highlightsEn: [
        'Build-ready house pads, shop pads & gravel drives',
        'Fixes standing backyard water & washout zones',
        'Smooth final grade ready for sod, seed or lime rock',
      ],
      highlightsEs: [
        'Plataformas listas para casa, taller o grava compactada',
        'Elimina encharcamientos y áreas con deslaves en patios',
        'Acabado parejo listo para pasto, siembra o caliza',
      ],
    },
    {
      id: 'fence-fire-trails',
      number: '05',
      icon: 'shield',
      titleEn: 'Fence Corridors, Firebreaks & Trails',
      titleEs: 'Linderos de Cerca, Cortafuegos y Senderos',
      summaryEn:
        'Straight perimeter fence lines, 30-ft wildfire fuel buffers around wooded homes, utility easements, and riding or UTV trails cut cleanly through thick acreage.',
      summaryEs:
        'Corredores rectos para instalar cercas, franjas cortafuegos de 30 pies alrededor de casas en zonas boscosas, brechas de servicio y senderos limpios.',
      highlightsEn: [
        'Property boundaries opened cleanly without disturbing stakes',
        'Strips volatile palmetto ladder fuels near structures',
        'Creates walkable & UTV-ready trails across rural land',
      ],
      highlightsEs: [
        'Linderos despejados sin mover estacas topográficas',
        'Elimina palma sierra combustible cerca de viviendas',
        'Abre senderos transitables a pie o cuatrimoto en fincas',
      ],
    },
    {
      id: 'storm-cleanup',
      number: '06',
      icon: 'cloud-lightning',
      titleEn: 'Storm Debris Cleanup & Brush Hauling',
      titleEs: 'Limpieza por Tormentas y Retiro de Troncos',
      summaryEn:
        'Rapid mobilization after coastal storms and hurricanes—using heavy grapples and loaders to clear blocked driveways, downed pine limbs, root balls, and wind-thrown timber.',
      summaryEs:
        'Movilización rápida tras huracanes y tormentas fuertes para despejar accesos bloqueados, pinos caídos, cepas volteadas y pilas pesadas de ramaje.',
      highlightsEn: [
        'Priority driveway & access restoration after severe weather',
        'Clean stacking, chipping or full haul-off of heavy timber',
        'Clear, fair communication from first call to final sweep',
      ],
      highlightsEs: [
        'Apertura prioritaria de accesos tras mal clima',
        'Apilado ordenado, triturado o retiro completo de troncos',
        'Comunicación clara y justa de principio a fin',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'vlm-work-01',
      url: '/assets/vlm/work-01.jpg',
      titleEn: 'Dedicated Fecon Tracked Forestry Carrier',
      titleEs: 'Trituradora Forestal Fecon Sobre Orugas',
      locationEn: 'Jacksonville, FL · High-Horsepower Mulching',
      locationEs: 'Jacksonville, FL · Maquinaria de Alto Torque',
      captionEn:
        'Varner Land Management heavy Fecon tracked forestry mulcher tearing through dense Northeast Florida underbrush and heavy saplings.',
      captionEs:
        'Trituradora forestal sobre orugas Fecon de Varner Land Management abriendo paso entre matorral espeso y arbolado bajo en Jacksonville.',
    },
    {
      id: 'vlm-work-02',
      url: '/assets/vlm/work-02.jpg',
      titleEn: 'CAT Tracked Skid Steer Perimeter Clearing',
      titleEs: 'Desmonte de Linderos con Orugas CAT',
      locationEn: 'Ponte Vedra, FL · Fence-Line Clearing',
      locationEs: 'Ponte Vedra, FL · Limpieza junto a Cercas',
      captionEn:
        'Caterpillar compact track loader with rotary drum head clearing overgrown pine and palmetto brush right along residential ranch fencing.',
      captionEs:
        'Minicargador de orugas CAT con tambor triturador despejando palmas y matorral junto al cerco de madera sin dañar la propiedad.',
    },
    {
      id: 'vlm-work-03',
      url: '/assets/vlm/work-03.jpg',
      titleEn: 'Steep Retention Pond Slope Mulching',
      titleEs: 'Limpieza en Talud de Estanque Pluvial',
      locationEn: 'St. Johns, FL · Embankment Maintenance',
      locationEs: 'St. Johns, FL · Mantenimiento de Taludes',
      captionEn:
        'CAT 299D with Fecon mulching attachment traversing steep pond embankments cleanly alongside residential backyard fencing.',
      captionEs:
        'CAT 299D con cabezal Fecon trabajando con estabilidad en pendientes pronunciadas de estanque junto a cercas residenciales.',
    },
    {
      id: 'vlm-work-04',
      url: '/assets/vlm/work-04.jpg',
      titleEn: 'Shoreline & Waterline Brush Clearing',
      titleEs: 'Despeje de Orilla y Borde de Estanque',
      locationEn: 'Mandarin, Jacksonville, FL · Waterfront Bank',
      locationEs: 'Mandarin, Jacksonville, FL · Borde de Agua',
      captionEn:
        'Tracked slope mulching reaching down to the waterline to eliminate invasive cattails, vines, and bank overgrowth safely.',
      captionEs:
        'Triturado preciso hasta la línea del agua para eliminar maleza invasora y vegetación cerrada en bordes de estanque.',
    },
    {
      id: 'vlm-work-05',
      url: '/assets/vlm/work-05.jpg',
      titleEn: 'Cleared Acreage Keeping Mature Live Oaks',
      titleEs: 'Terreno Despejado Conservando Robles',
      locationEn: 'Middleburg, FL · Selective Lot Prep',
      locationEs: 'Middleburg, FL · Desmonte Selectivo',
      captionEn:
        'Multi-acre parcel cleared and smoothed down to clean sandy soil while preserving stately mature live oaks for natural shade.',
      captionEs:
        'Propiedad despejada y nivelada hasta tierra limpia conservando los robles maduros que brindan sombra natural.',
    },
    {
      id: 'vlm-work-06',
      url: '/assets/vlm/work-06.jpg',
      titleEn: 'Clean Mulch Edge Next to Turf',
      titleEs: 'Transición Limpia entre Mantillo y Césped',
      locationEn: 'Orange Park, FL · Yard Expansion',
      locationEs: 'Orange Park, FL · Ampliación de Patio',
      captionEn:
        'Seamless transition from freshly mulched underbrush straight into existing residential lawn with zero leftover brush piles.',
      captionEs:
        'Transición impecable del área recién triturada hacia el césped existente sin montones de ramas ni quema.',
    },
    {
      id: 'vlm-work-07',
      url: '/assets/vlm/work-07.jpg',
      titleEn: 'Heavy Carbide-Tooth Drum In Action',
      titleEs: 'Tambor Pesado de Carburo en Acción',
      locationEn: 'Yulee, FL · Saw Palmetto Flatwoods',
      locationEs: 'Yulee, FL · Monte de Palma Sierra',
      captionEn:
        'High-flow forestry mulcher head stacked with brush mid-pass, turning thick palmettos and scrub oak into natural mulch.',
      captionEs:
        'Cabezal forestal de alto flujo convirtiendo palma sierra y matorral denso en mantillo orgánico natural en una sola pasada.',
    },
    {
      id: 'vlm-work-08',
      url: '/assets/vlm/work-08.jpg',
      titleEn: 'Flush Stump & Root Crown Grinding',
      titleEs: 'Eliminación de Tocones al Ras del Suelo',
      locationEn: 'Callahan, FL · Ground-Level Finishing',
      locationEs: 'Callahan, FL · Acabado a Nivel de Piso',
      captionEn:
        'Operator cab view grinding pine and oak stumps flush below dirt grade for effortless mowing and site leveling.',
      captionEs:
        'Vista desde cabina rebajando cepas de pino y roble al ras del suelo para permitir el paso limpio de podadora o nivelación.',
    },
    {
      id: 'vlm-work-09',
      url: '/assets/vlm/work-09.jpg',
      titleEn: 'Deep Woods Saw Palmetto Mulching',
      titleEs: 'Triturado en Bosque Denso de Palma Sierra',
      locationEn: 'Fernandina Beach, FL · Understory Clearing',
      locationEs: 'Fernandina Beach, FL · Limpieza Forestal',
      captionEn:
        'Tracked forestry carrier weaving selectively between tall longleaf pines to erase thick saw palmetto and ladder fuels.',
      captionEs:
        'Máquina forestal avanzando entre pinos altos para eliminar palma sierra cerrada y maleza combustible del sotobosque.',
    },
    {
      id: 'vlm-work-10',
      url: '/assets/vlm/work-10.jpg',
      titleEn: 'Denis Cimaf Brush & Palmetto Head',
      titleEs: 'Cabezal Denis Cimaf Cortando Maleza',
      locationEn: 'San Pablo, FL · Precision Clearing',
      locationEs: 'San Pablo, FL · Triturado de Precisión',
      captionEn:
        'Knife-style Denis Cimaf mulching attachment slicing stubborn palmetto trunks and green scrub clean to the earth.',
      captionEs:
        'Implemento Denis Cimaf cortando troncos de palma sierra y brotes verdes al ras para dejar un acabado parejo.',
    },
    {
      id: 'vlm-work-11',
      url: '/assets/vlm/work-11.jpg',
      titleEn: 'Park-Like Wooded Acreage Finishing',
      titleEs: 'Acabado Tipo Parque en Parcela Amplia',
      locationEn: 'Arlington, Jacksonville, FL · Estate Lot',
      locationEs: 'Arlington, Jacksonville, FL · Lote Privado',
      captionEn:
        'CAT 299D finishing wide-open acreage cleanly around tall Florida pines, leaving a uniform, walkable mulch floor.',
      captionEs:
        'CAT 299D finalizando terreno abierto entre pinos altos de Florida con suelo parejo de mantillo listo para disfrutar.',
    },
    {
      id: 'vlm-work-12',
      url: '/assets/vlm/work-12.jpg',
      titleEn: 'Horse Fence & Pasture Reclamation',
      titleEs: 'Recuperación de Potrero y Cercado Rural',
      locationEn: 'Baldwin, FL · Rural Acreage',
      locationEs: 'Baldwin, FL · Predio Rural',
      captionEn:
        'Overgrown fenceline timber and thick vines opened cleanly beside split-rail horse fencing while keeping shade trees intact.',
      captionEs:
        'Lindero invadido junto a cerca rural despejado limpiamente manteniendo los árboles de sombra intactos para el ganado.',
    },
  ],
  reviews: [
    {
      id: 'rev-travis-k',
      author: 'Travis K.',
      location: 'Jacksonville, FL · Forestry Mulching',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'He had the area cleared within a few days of my call. Very responsive, brought heavy commercial equipment, and left the whole property looking clean and walkable. Again, I would highly recommend his company for any clearing project.',
      textEs:
        'Tuvo toda el área despejada a los pocos días de mi llamada. Muy atento, trajo maquinaria comercial pesada y dejó la propiedad limpia y transitable. Recomiendo muchísimo su empresa para cualquier proyecto de limpieza.',
    },
    {
      id: 'rev-brianna-w',
      author: 'Brianna W.',
      location: 'Ponte Vedra, FL · Homesite Clearing',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'David and his crew cleared two thick acres of saw palmetto and scrub brush around our future homesite without damaging a single mature live oak we flagged. Honest pricing and spotless results.',
      textEs:
        'David y su equipo limpiaron dos acres espesos de palma sierra alrededor de nuestro futuro hogar sin dañar ni un solo roble que marcamos. Precios justos y resultados impecables.',
    },
    {
      id: 'rev-marcus-h',
      author: 'Marcus H.',
      location: 'Yulee, FL · Pond Excavation & Mulching',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'We hired Varner Land Management to mulch four acres and dig a drainage swale plus retention area. David showed up on time, worked steady all day, and hit every grade target we discussed.',
      textEs:
        'Contratamos a Varner Land Management para triturar cuatro acres y excavar una zanja de drenaje con estanque. David llegó puntual, trabajó sin parar y cumplió exactamente con los niveles acordados.',
    },
    {
      id: 'rev-cindy-l',
      author: 'Cindy L.',
      location: 'St. Augustine, FL · Storm Debris Cleanup',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'After the storm dropped two massive pines across our back drive and paddock, David answered immediately and had everything grappled, mulched, and cleared before the weekend. Lifesaver!',
      textEs:
        'Después de que la tormenta tiró dos pinos enormes sobre nuestra entrada y corral, David contestó de inmediato y dejó todo triturado y despejado antes del fin de semana. ¡Excelente servicio!',
    },
    {
      id: 'rev-gregg-t',
      author: 'Gregg T. (Custom Builder)',
      location: 'Middleburg, FL · Site Prep & Pad Grading',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'I build custom homes across Clay and Duval Counties and rely on Varner Land Management whenever I need lots cleared, stumps pulled, and pads graded right on schedule.',
      textEs:
        'Construyo casas personalizadas en Clay y Duval y siempre confío en Varner Land Management cuando necesito limpiar lotes, sacar cepas y nivelar plataformas a tiempo.',
    },
    {
      id: 'rev-kyle-m',
      author: 'Kyle M.',
      location: 'Orange Park, FL · Fence-Line & Stump Removal',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Our fence installers could not even see our back property line for all the vines and palmettos. David mulched the entire perimeter crisp and ground out three old stumps in one afternoon.',
      textEs:
        'Los instaladores de la cerca ni siquiera veían el lindero trasero por las enredaderas y palmas. David trituró todo el perímetro y eliminó tres tocones viejos en una sola tarde.',
    },
    {
      id: 'rev-derek-p',
      author: 'Derek P.',
      location: 'Mandarin, Jacksonville, FL · Firebreak & Acreage',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Top-notch equipment and zero shortcuts. They turned an overgrown jungle behind our barn into a park-like wooded lawn with natural mulch ground cover—zero burn piles needed.',
      textEs:
        'Maquinaria de primera y cero atajos. Convirtieron una selva impenetrable detrás de nuestro granero en un jardín arbolado tipo parque con mantillo natural, sin necesidad de quemar nada.',
    },
    {
      id: 'rev-heather-r',
      author: 'Heather R.',
      location: 'Callahan, FL · Pasture & Trail Clearing',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Super easy to work with from the first phone call to final walkthrough. David gave us a clear written quote, cut two miles of riding trails around our property, and charged exactly what he quoted.',
      textEs:
        'Súper fácil trabajar con ellos desde la primera llamada. David nos dio un presupuesto claro por escrito, abrió senderos por toda la propiedad y cobró exactamente lo acordado.',
    },
    {
      id: 'rev-anthony-b',
      author: 'Anthony B.',
      location: 'Fernandina Beach, FL · Underbrush Mulching',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Best land clearing crew in Northeast Florida. Fast scheduling, heavy equipment that eats dense brush effortlessly, and courteous communication throughout the entire job.',
      textEs:
        'El mejor equipo de limpieza de terrenos en el noreste de Florida. Agenda rápida, maquinaria potente y comunicación amable durante todo el proyecto.',
    },
  ],
  faqs: [
    {
      id: 'faq-area',
      questionEn: 'What cities and counties does Varner Land Management serve?',
      questionEs: '¿Qué ciudades y condados atiende Varner Land Management?',
      answerEn:
        'Based in Jacksonville, FL (32225), we serve Duval, St. Johns, Clay, and Nassau Counties—including Jacksonville, Ponte Vedra, St. Augustine, Yulee, Callahan, Middleburg, Orange Park, Fernandina Beach, Mandarin, Arlington, San Pablo, and Baldwin.',
      answerEs:
        'Desde nuestra base en Jacksonville, FL (32225), atendemos los condados de Duval, St. Johns, Clay y Nassau: Jacksonville, Ponte Vedra, St. Augustine, Yulee, Callahan, Middleburg, Orange Park, Fernandina Beach, Mandarin, Arlington, San Pablo y Baldwin.',
    },
    {
      id: 'faq-mulching',
      questionEn: 'Why choose forestry mulching instead of bulldozing and burn piles?',
      questionEs: '¿Por qué elegir triturado forestal en lugar de bulldozer y quemas?',
      answerEn:
        'Forestry mulching shreds underbrush, saw palmetto, and small saplings right where they stand into an organic mulch layer. You avoid burn permits, toxic smoke, costly dump-truck hauling, and stripping away your valuable topsoil—while protecting keeper oaks and pines.',
      answerEs:
        'El triturado forestal convierte la palma sierra y maleza en una capa de mantillo orgánico en el sitio. Evitas permisos de quema, humo, acarreos costosos y pérdida de tierra fértil, protegiendo al mismo tiempo los robles y pinos que quieras conservar.',
    },
    {
      id: 'faq-services',
      questionEn: 'Do you also handle excavation, stump removal, and grading?',
      questionEs: '¿También realizan excavación, extracción de cepas y nivelación?',
      answerEn:
        'Yes! Beyond heavy forestry mulching, we handle complete homesite clearing, excavator stump extraction, commercial stump grinding, drainage swales and retention ponds, build-pad grading, perimeter fence lines, and storm debris cleanup.',
      answerEs:
        'Sí. Además del triturado forestal pesado, hacemos desmonte completo para construcción, extracción de tocones con excavadora, destoconado comercial, drenajes, estanques, nivelación de plataformas, linderos de cerca y limpieza tras tormentas.',
    },
    {
      id: 'faq-turnaround',
      questionEn: 'How quickly can you clear my property once we agree on a quote?',
      questionEs: '¿Qué tan rápido pueden iniciar los trabajos tras aprobar el estimado?',
      answerEn:
        'Most residential lots (1/4 acre to 2 acres) are scheduled within days of your walkthrough and completed in a single day. Larger multi-acre tracts and custom site-prep jobs are scheduled with clear daily milestones.',
      answerEs:
        'La mayoría de los lotes residenciales (1/4 a 2 acres) se programan a los pocos días de la visita y quedan listos en un solo día. Parcelas más grandes se coordinan con fechas claras.',
    },
    {
      id: 'faq-pricing',
      questionEn: 'How much does forestry mulching or lot clearing cost in Jacksonville?',
      questionEs: '¿Cuánto cuesta el triturado forestal o desmonte en Jacksonville?',
      answerEn:
        'Our minimum mobilization starts at $1,100. Quarter-acre residential lots typically range from $1,100–$1,900 depending on density, full 1-acre lots average $1,800–$3,650, and tracts of 5+ acres automatically receive our 12% bulk acreage discount.',
      answerEs:
        'Nuestra movilización mínima es de $1,100 USD. Lotes de 1/4 acre suelen rondar $1,100–$1,900 según densidad, 1 acre completo promedia $1,800–$3,650 y los terrenos de 5+ acres reciben automáticamente un 12% de descuento por volumen.',
    },
    {
      id: 'faq-quote',
      questionEn: 'How do I book a free on-site estimate with David Varner?',
      questionEs: '¿Cómo agendo una cotización gratuita en sitio con David Varner?',
      answerEn:
        'Use our instant Lot Estimator above, pick any open Mon–Sun window on the Site Visit Calendar, chat with Hannah right here on the page, or call/text David Varner directly at (904) 899-2980.',
      answerEs:
        'Usa la calculadora arriba, elige un horario disponible de lunes a domingo en el calendario, chatea con Hannah aquí mismo o llama directo a David Varner al (904) 899-2980.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
