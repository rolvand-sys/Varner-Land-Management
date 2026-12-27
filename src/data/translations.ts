export type Language = 'en' | 'es';

export interface ScopeChip {
  label: string;
  line: string;
}

export interface StandardTermItem {
  title: string;
  body: string;
}

export interface TranslationSchema {
  nav: {
    estimator: string;
    schedule: string;
    services: string;
    ourWork: string;
    reviews: string;
    faq: string;
    callNow: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    googleReviewsSuffix: string;
    serviceFocusLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    acreageLabel: string;
    acreageOptions: string[];
    submitButton: string;
    validationError: string;
    successTitle: string;
    successMessage: string;
    successReset: string;
  };
  estimator: {
    step1Title: string;
    customAcreageLabel: string;
    customAcreagePlaceholder: string;
    customAcreageHint: string;
    quickPresetsLabel: string;
    acresUnitSingular: string;
    acresUnitPlural: string;
    step2Title: string;
    step3Title: string;
    step3Optional: string;
    outputTitle: string;
    baseClearingLabel: string;
    addonsRowLabel: string;
    perAcreSuffix: string;
    estimateNoteTitle: string;
    estimateNoteBody: string;
    estimateNoteAssistantCta: string;
    estimateNoteCalendarCta: string;
    mobileAddonsShort: string;
    mobileJumpToSummary: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    addressLabel: string;
    addressPlaceholder: string;
    timelineLabel: string;
    timelineOptions: string[];
    lockSubmitButton: string;
    validationError: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    summaryAcreage: string;
    summaryDensity: string;
    summaryAddons: string;
    noAddonsSelected: string;
    summaryEstimate: string;
    summaryContact: string;
    summaryTimeline: string;
    adjustEstimateAction: string;
  };
  gallery: {
    zoomLabel: string;
    fallbackLabel: string;
    closeLightbox: string;
    prevPhoto: string;
    nextPhoto: string;
  };
  reviews: {
    googleBadge: string;
  };
  footer: {
    contactTitle: string;
    hoursTitle: string;
    serviceAreaTitle: string;
    navigationTitle: string;
    ownerAgendaButton: string;
    contractorToolButton: string;
  };
  contractorTool: {
    pinModalTitle: string;
    pinModalSubtitle: string;
    closePinModal: string;
    pinLabel: string;
    pinError: string;
    unlockButton: string;
    generatorTitle: string;
    fieldQuoteLabel: string;
    downloadPdfButton: string;
    lockButton: string;
    closeGenerator: string;
    tabEdit: string;
    tabPreview: string;
    clientNameLabel: string;
    clientNamePlaceholder: string;
    clientNameFallback: string;
    clientContactLabel: string;
    clientContactPlaceholder: string;
    clientContactFallback: string;
    propertyAddressLabel: string;
    propertyAddressPlaceholder: string;
    propertyAddressFallback: string;
    parcelLocationLabel: string;
    acreageLabel: string;
    acreagePlaceholder: string;
    estimatedAreaPrefix: string;
    tbdLabel: string;
    validForLabel: string;
    validForPlaceholder: string;
    validForPrefix: string;
    validPrefix: string;
    scopeLabel: string;
    tapChipsHint: string;
    scopeChips: ScopeChip[];
    scopePlaceholder: string;
    scopeFallback: string;
    detailedScopeHeading: string;
    totalPriceLabel: string;
    depositPercentLabel: string;
    depositDueLabel: string;
    balanceDueLabel: string;
    termsIncludedNote: string;
    serviceAreaPrefix: string;
    proposalHeading: string;
    quoteNumberPrefix: string;
    issuedLabel: string;
    preparedForLabel: string;
    quoteSummaryHeading: string;
    totalQuotedPriceLabel: string;
    depositDuePrefix: string;
    balanceUponCompletionLabel: string;
    standardTermsHeading: string;
    standardTerms: StandardTermItem[];
    clientSignatureLabel: string;
    dateLabel: string;
    preparedByPrefix: string;
    licensedContractorNote: string;
    authorizedContractorLabel: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    nav: {
      estimator: 'Lot Estimator',
      schedule: 'Site Visit',
      services: 'Services',
      ourWork: 'Our Work',
      reviews: 'Reviews',
      faq: 'FAQ',
      callNow: 'Call',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      googleReviewsSuffix: 'Customer Reviews',
      serviceFocusLabel: 'Requested Service',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Robert Davis',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(904) 555-0199',
      locationLabel: 'Property Address or City',
      locationPlaceholder: 'e.g. Jacksonville, FL or Ponte Vedra, FL',
      acreageLabel: 'Estimated Acreage',
      acreageOptions: [
        'Under 1/2 Acre',
        '1/2 – 1 Acre',
        '1 – 2.5 Acres',
        '2.5 – 5 Acres',
        '5+ Acres / Commercial / Estate',
      ],
      submitButton: 'Get Your Free Estimate',
      validationError: 'Please enter your name, a valid phone number, and property location.',
      successTitle: 'Estimate Request Received',
      successMessage:
        'Thank you! David Varner and the Varner Land Management crew will review your property details and follow up shortly — or call us at (904) 899-2980.',
      successReset: 'Submit another property',
    },
    estimator: {
      step1Title: '1. Enter Your Exact Acreage',
      customAcreageLabel: 'Property Size (decimals supported, e.g. 0.50 or 2.13)',
      customAcreagePlaceholder: 'e.g. 1.00',
      customAcreageHint: 'Type any acreage from 0.10 to 500 acres, or tap a quick size below.',
      quickPresetsLabel: 'Quick presets',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Select Vegetation & Brush Density',
      step3Title: '3. Optional Add-Ons',
      step3Optional: 'Optional',
      outputTitle: 'Estimated Project Investment',
      baseClearingLabel: 'Forestry Mulching / Clearing',
      addonsRowLabel: 'Selected Add-Ons',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Important Clarifying Note',
      estimateNoteBody:
        'These figures are preliminary estimated prices only. An on-site property evaluation is required to confirm exact pricing. You can book your free evaluation directly with Hannah, our virtual assistant, or using the booking calendar right below.',
      estimateNoteAssistantCta: 'Book with Hannah (AI Assistant)',
      estimateNoteCalendarCta: 'Go to Booking Calendar',
      mobileAddonsShort: 'add-ons',
      mobileJumpToSummary: 'View Summary',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Mark Miller',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '(904) 555-0142',
      addressLabel: 'Property Address / Parcel ID',
      addressPlaceholder: 'Jacksonville, FL / Duval, St. Johns, Clay or Nassau',
      timelineLabel: 'Preferred Timeline',
      timelineOptions: [
        'As soon as possible (This week)',
        'Within 2 – 4 weeks',
        'Planning / Future project (1–3 months)',
      ],
      lockSubmitButton: 'Lock In Estimate & Request Site Visit',
      validationError: 'Please enter your name, a valid 7+ digit phone number, and property address.',
      confirmedTitle: 'Estimate Locked & Logged',
      confirmedSubtitle:
        'Varner Land Management will review your parcel details and follow up to schedule your free on-site walkthrough.',
      summaryAcreage: 'Acreage',
      summaryDensity: 'Density',
      summaryAddons: 'Add-Ons',
      noAddonsSelected: 'None selected',
      summaryEstimate: 'Estimated Range',
      summaryContact: 'Contact Details',
      summaryTimeline: 'Timeline',
      adjustEstimateAction: 'Adjust Estimate Parameters',
    },
    gallery: {
      zoomLabel: 'Enlarge project photo',
      fallbackLabel: 'Varner Land Management',
      closeLightbox: 'Close photo viewer',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    reviews: {
      googleBadge: 'Verified Review',
    },
    footer: {
      contactTitle: 'Contact & Base',
      hoursTitle: 'Operating Hours',
      serviceAreaTitle: 'Service Area',
      navigationTitle: 'Quick Links',
      ownerAgendaButton: 'Owner Agenda',
      contractorToolButton: 'Field Quote PDF',
    },
    contractorTool: {
      pinModalTitle: 'Contractor Field Quote Access',
      pinModalSubtitle: 'Enter your 4-digit contractor PIN to create or print a client proposal PDF.',
      closePinModal: 'Close PIN dialog',
      pinLabel: 'Contractor PIN',
      pinError: 'Invalid contractor PIN. Please verify and try again.',
      unlockButton: 'Unlock Field Quote Tool',
      generatorTitle: 'Field Quote & Proposal Builder',
      fieldQuoteLabel: 'Field Quote',
      downloadPdfButton: 'Print / Save PDF',
      lockButton: 'Lock Tool',
      closeGenerator: 'Close quote builder',
      tabEdit: 'Edit Details',
      tabPreview: 'Proposal Preview',
      clientNameLabel: 'Client Name',
      clientNamePlaceholder: 'e.g. Thomas Ward',
      clientNameFallback: 'Property Owner',
      clientContactLabel: 'Client Phone / Email',
      clientContactPlaceholder: '(904) 555-0188',
      clientContactFallback: 'Phone / Email on file',
      propertyAddressLabel: 'Property Address / Parcel',
      propertyAddressPlaceholder: 'Jacksonville / Ponte Vedra / Yulee, FL',
      propertyAddressFallback: 'Property location TBD',
      parcelLocationLabel: 'Project Site',
      acreageLabel: 'Acreage / Scope Size',
      acreagePlaceholder: 'e.g. 1.00 Acre',
      estimatedAreaPrefix: 'Cleared Area',
      tbdLabel: 'TBD',
      validForLabel: 'Quote Valid For',
      validForPlaceholder: '14 Days',
      validForPrefix: 'Valid for',
      validPrefix: 'Valid',
      scopeLabel: 'Scope of Work',
      tapChipsHint: 'Tap chips to insert',
      scopeChips: [
        {
          label: 'Heavy Forestry Mulching',
          line: '• Single-pass tracked forestry mulching of saw palmetto, gallberry, vines, and pine underbrush while preserving keeper live oaks & pines.',
        },
        {
          label: 'Lot & Homesite Clearing',
          line: '• Selective or full lot clearing for custom homesites, pole barns, driveways, and commercial tracts.',
        },
        {
          label: 'Excavation & Stump Removal',
          line: '• Tracked excavator stump & root-ball extraction, commercial stump grinding, retention ponds, and drainage swales.',
        },
        {
          label: 'Precision Pad Grading',
          line: '• Box-blade finish grading, build-pad contouring, and runoff drainage leveling ready for slabs or sod.',
        },
        {
          label: 'Storm Cleanup & Firebreaks',
          line: '• 30-ft defensible wildfire line clearing plus brush grapple storm debris stacking and haul-off.',
        },
      ],
      scopePlaceholder: 'Describe lot size, vegetation, forestry mulching, stump removal, excavation, or pad grading...',
      scopeFallback: 'Forestry mulching, lot clearing, stump removal, grading, and cleanup per walkthrough.',
      detailedScopeHeading: 'Detailed Scope of Work',
      totalPriceLabel: 'Total Quoted Price ($)',
      depositPercentLabel: 'Deposit (%)',
      depositDueLabel: 'Deposit Due',
      balanceDueLabel: 'Balance Upon Completion',
      termsIncludedNote: 'Standard Northeast Florida forestry mulching, land clearing & site prep terms included automatically.',
      serviceAreaPrefix: 'Service Area',
      proposalHeading: 'Written Estimate & Proposal',
      quoteNumberPrefix: 'Quote #',
      issuedLabel: 'Issued',
      preparedForLabel: 'Prepared For',
      quoteSummaryHeading: 'Investment Summary',
      totalQuotedPriceLabel: 'Total Quoted Investment',
      depositDuePrefix: 'Deposit Due to Schedule',
      balanceUponCompletionLabel: 'Balance Due Upon Completion',
      standardTermsHeading: 'Standard Land Clearing, Mulching & Excavation Terms',
      standardTerms: [
        {
          title: 'Permits & Environmental Compliance:',
          body: 'Required county tree, wetland, or site clearing permits are confirmed prior to mobilization.',
        },
        {
          title: 'Underground & Boundary Marking:',
          body: 'Client is responsible for marking property corners, septic systems, irrigation lines, well heads, and private utilities before work begins.',
        },
        {
          title: 'Hidden Debris & Subsurface Obstructions:',
          body: 'Unforeseen buried concrete, metal, or additional haul-off loads discovered on site require customer approval.',
        },
        {
          title: 'Weather & Payment Terms:',
          body: 'Scheduling depends on safe ground conditions. Final balance is due immediately upon walkthrough and completion of work.',
        },
      ],
      clientSignatureLabel: 'Client Signature',
      dateLabel: 'Date',
      preparedByPrefix: 'Prepared by',
      licensedContractorNote: 'Varner Land Management, LLC · 11440 Sugar Maple Pl S, Jacksonville, FL 32225 · (904) 899-2980',
      authorizedContractorLabel: 'Authorized Contractor',
    },
  },
  es: {
    nav: {
      estimator: 'Cotizador',
      schedule: 'Agendar Visita',
      services: 'Servicios',
      ourWork: 'Trabajos',
      reviews: 'Reseñas',
      faq: 'Preguntas',
      callNow: 'Llamar',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      googleReviewsSuffix: 'Reseñas de Clientes',
      serviceFocusLabel: 'Servicio Solicitado',
      nameLabel: 'Tu Nombre',
      namePlaceholder: 'Ej. Roberto Díaz',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(904) 555-0199',
      locationLabel: 'Dirección o Ciudad del Terreno',
      locationPlaceholder: 'Ej. Jacksonville, FL o Ponte Vedra, FL',
      acreageLabel: 'Tamaño Aproximado',
      acreageOptions: [
        'Menos de 1/2 Acre',
        '1/2 – 1 Acre',
        '1 – 2.5 Acres',
        '2.5 – 5 Acres',
        '5+ Acres / Comercial / Finca',
      ],
      submitButton: 'Solicitar Estimado Gratis',
      validationError: 'Por favor ingresa tu nombre, un teléfono válido y la ubicación del terreno.',
      successTitle: 'Solicitud Recibida',
      successMessage:
        '¡Gracias! David Varner y el equipo de Varner Land Management revisarán los datos de tu propiedad y te contactarán pronto — o llámanos al (904) 899-2980.',
      successReset: 'Enviar otro terreno',
    },
    estimator: {
      step1Title: '1. Indica el Tamaño de Tu Terreno',
      customAcreageLabel: 'Cantidad de acres (admite decimales, ej. 0.50 o 2.13)',
      customAcreagePlaceholder: 'Ej. 1.00',
      customAcreageHint: 'Escribe cualquier medida desde 0.10 hasta 500 acres, o elige un tamaño rápido abajo.',
      quickPresetsLabel: 'Tamaños rápidos',
      acresUnitSingular: 'Acre',
      acresUnitPlural: 'Acres',
      step2Title: '2. Densidad de Maleza y Vegetación',
      step3Title: '3. Servicios Adicionales',
      step3Optional: 'Opcional',
      outputTitle: 'Inversión Estimada del Proyecto',
      baseClearingLabel: 'Triturado y Limpieza',
      addonsRowLabel: 'Adicionales Seleccionados',
      perAcreSuffix: '/ acre',
      estimateNoteTitle: 'Nota Aclaratoria',
      estimateNoteBody:
        'Estos valores son únicamente precios estimados. Para confirmar el costo exacto hace falta una visita de evaluación del terreno, la cual puedes reservar ahora con Hannah, nuestra asistente virtual, o directamente en el calendario que se encuentra más abajo.',
      estimateNoteAssistantCta: 'Reservar con Hannah (Asistente Virtual)',
      estimateNoteCalendarCta: 'Ir al Calendario de Reservas',
      mobileAddonsShort: 'extras',
      mobileJumpToSummary: 'Ver Resumen',
      nameLabel: 'Nombre Completo',
      namePlaceholder: 'Ej. Carlos Méndez',
      phoneLabel: 'Número de Teléfono',
      phonePlaceholder: '(904) 555-0142',
      addressLabel: 'Dirección o Parcela del Terreno',
      addressPlaceholder: 'Jacksonville, FL / Condado Duval o St. Johns',
      timelineLabel: 'Fecha Deseada',
      timelineOptions: [
        'Lo antes posible (Esta semana)',
        'En 2 – 4 semanas',
        'Planeación / Proyecto futuro (1–3 meses)',
      ],
      lockSubmitButton: 'Fijar Estimado y Solicitar Visita',
      validationError: 'Ingresa tu nombre, teléfono válido de 7+ dígitos y dirección del terreno.',
      confirmedTitle: 'Estimado Registrado',
      confirmedSubtitle:
        'Varner Land Management revisará los datos de tu parcela y se pondrá en contacto para coordinar la visita gratuita.',
      summaryAcreage: 'Superficie',
      summaryDensity: 'Densidad',
      summaryAddons: 'Adicionales',
      noAddonsSelected: 'Ninguno seleccionado',
      summaryEstimate: 'Rango Estimado',
      summaryContact: 'Datos de Contacto',
      summaryTimeline: 'Plazo',
      adjustEstimateAction: 'Ajustar Parámetros del Estimado',
    },
    gallery: {
      zoomLabel: 'Ampliar foto del proyecto',
      fallbackLabel: 'Varner Land Management',
      closeLightbox: 'Cerrar visor de fotos',
      prevPhoto: 'Foto anterior',
      nextPhoto: 'Foto siguiente',
    },
    reviews: {
      googleBadge: 'Reseña Verificada',
    },
    footer: {
      contactTitle: 'Contacto y Base',
      hoursTitle: 'Horario de Atención',
      serviceAreaTitle: 'Área de Servicio',
      navigationTitle: 'Navegación',
      ownerAgendaButton: 'Agenda Dueño',
      contractorToolButton: 'PDF Cotización',
    },
    contractorTool: {
      pinModalTitle: 'Acceso para Contratista',
      pinModalSubtitle: 'Ingresa tu PIN de 4 dígitos para generar e imprimir una propuesta en PDF.',
      closePinModal: 'Cerrar ventana de PIN',
      pinLabel: 'PIN de Contratista',
      pinError: 'PIN incorrecto. Verifica e intenta de nuevo.',
      unlockButton: 'Desbloquear Generador PDF',
      generatorTitle: 'Generador de Propuesta en Campo',
      fieldQuoteLabel: 'Cotización',
      downloadPdfButton: 'Imprimir / Guardar PDF',
      lockButton: 'Bloquear',
      closeGenerator: 'Cerrar generador',
      tabEdit: 'Editar Datos',
      tabPreview: 'Vista Previa PDF',
      clientNameLabel: 'Nombre del Cliente',
      clientNamePlaceholder: 'Ej. Tomás Morales',
      clientNameFallback: 'Propietario del Terreno',
      clientContactLabel: 'Teléfono / Correo del Cliente',
      clientContactPlaceholder: '(904) 555-0188',
      clientContactFallback: 'Contacto en archivo',
      propertyAddressLabel: 'Dirección / Parcela',
      propertyAddressPlaceholder: 'Jacksonville / Ponte Vedra / Yulee, FL',
      propertyAddressFallback: 'Ubicación por confirmar',
      parcelLocationLabel: 'Sitio del Proyecto',
      acreageLabel: 'Acres / Superficie',
      acreagePlaceholder: 'Ej. 1.00 Acre',
      estimatedAreaPrefix: 'Área a Limpiar',
      tbdLabel: 'Por definir',
      validForLabel: 'Validez de Cotización',
      validForPlaceholder: '14 Días',
      validForPrefix: 'Válida por',
      validPrefix: 'Válida',
      scopeLabel: 'Alcance del Trabajo',
      tapChipsHint: 'Toca para agregar',
      scopeChips: [
        {
          label: 'Triturado Forestal Pesado',
          line: '• Triturado forestal sobre orugas de palma sierra, matorral y sotobosque protegiendo robles y pinos maduros.',
        },
        {
          label: 'Desmonte de Lotes',
          line: '• Limpieza selectiva o completa de lotes residenciales, cobertizos, accesos y parcelas comerciales.',
        },
        {
          label: 'Excavación y Cepas',
          line: '• Extracción de cepas y raíces con excavadora, destoconado comercial, estanques y zanjas de drenaje.',
        },
        {
          label: 'Nivelación de Terreno',
          line: '• Nivelación de precisión para plataformas de construcción, caminos de grava y escurrimiento pluvial.',
        },
        {
          label: 'Tormentas y Cortafuegos',
          line: '• Brecha cortafuegos de 30 pies y limpieza con garra hidráulica tras tormentas o huracanes.',
        },
      ],
      scopePlaceholder: 'Describe tamaño del lote, vegetación, triturado forestal, extracción de cepas, excavación o nivelación...',
      scopeFallback: 'Triturado forestal, limpieza de lotes, extracción de tocones, nivelación y retiro según visita.',
      detailedScopeHeading: 'Alcance Detallado del Trabajo',
      totalPriceLabel: 'Precio Total Cotizado ($)',
      depositPercentLabel: 'Anticipo (%)',
      depositDueLabel: 'Anticipo Requerido',
      balanceDueLabel: 'Saldo al Finalizar',
      termsIncludedNote: 'Incluye términos estándar de triturado forestal, desmonte y terracería en el noreste de Florida.',
      serviceAreaPrefix: 'Área de Servicio',
      proposalHeading: 'Estimado y Propuesta Escrita',
      quoteNumberPrefix: 'Cotización #',
      issuedLabel: 'Emitida',
      preparedForLabel: 'Preparado Para',
      quoteSummaryHeading: 'Resumen de Inversión',
      totalQuotedPriceLabel: 'Inversión Total Cotizada',
      depositDuePrefix: 'Anticipo para Agendar',
      balanceUponCompletionLabel: 'Saldo al Completar el Trabajo',
      standardTermsHeading: 'Términos y Condiciones Estándar',
      standardTerms: [
        {
          title: 'Permisos y Cumplimiento Ambiental:',
          body: 'Los permisos locales de tala, humedales o limpieza de terrenos se confirman antes de iniciar los trabajos.',
        },
        {
          title: 'Marcado de Servicios y Linderos:',
          body: 'El cliente es responsable de señalar esquinas de parcela, fosas sépticas, riego, pozos y servicios subterráneos privados antes de iniciar.',
        },
        {
          title: 'Escombros Ocultos y Obstrucciones:',
          body: 'Concreto enterrado, metal o cargas adicionales descubiertas en sitio requieren aprobación del cliente.',
        },
        {
          title: 'Clima y Pago:',
          body: 'La programación depende de condiciones estables del suelo. El saldo final se liquida al concluir e inspeccionar el trabajo.',
        },
      ],
      clientSignatureLabel: 'Firma del Cliente',
      dateLabel: 'Fecha',
      preparedByPrefix: 'Preparado por',
      licensedContractorNote: 'Varner Land Management, LLC · 11440 Sugar Maple Pl S, Jacksonville, FL 32225 · (904) 899-2980',
      authorizedContractorLabel: 'Contratista Autorizado',
    },
  },
};
