window.I18N_DATA = window.I18N_DATA || {};
window.I18N_DATA.es = {
  meta: {
    title: "KONJA POWER | Armario BESS C&I 125kW/261kWh Refrigerado por Líquido",
    description: "Sistema de almacenamiento de energía todo en uno 125kW / 261kWh refrigerado por líquido para instaladores solares, EPC y empresas en Europa. IP55, extinción por aerosol, AI EMS.",
    keywords: "batería comercial 125kW 261kWh, almacenamiento energía C&I, refrigeración líquida BESS, peak shaving, autoconsumo industrial, KONJA POWER"
  },
  nav: {
    overview: "Aplicaciones",
    architecture: "Arquitectura",
    specs: "Especificaciones",
    caseStudy: "Caso de Estudio",
    inquiry: "Contacto",
    cta: "Obtener Cotización"
  },
  hero: {
    badge: "Modelo KJ-BESS-125-261L · Exterior IP55 · Anticorrosión C4",
    titleStart: "Refrigerado por Líquido 125kW / 261kWh",
    titleHighlight: "Armario BESS C&I Todo en Uno",
    subtitle: "Diseñado para instaladores solares europeos y globales, EPCs y C&I instalaciones comerciales e industriales. Integra 5 módulos LFP de 314Ah, PCS bidireccional de 125kW, refrigeración líquida, supresión de incendios por aerosol de doble nivel y EMS con IA en un espacio compacto de 1.35 m².",
    primaryCta: "Solicitar Cotización B2B",
    secondaryCta: "Ver Especificaciones Técnicas",
    stats: [
      { value: "261.2 kWh", label: "Energía Nominal (≥242 kWh Utilizable)" },
      { value: "125 kW", label: "Potencia de Salida CA Nominal" },
      { value: "≥98.5%", label: "Eficiencia Máx. PCS" },
      { value: "20 ms", label: "Conmutación Mín. On/Off-Grid" }
    ],
    angleFront: "Frente",
    angleLeft: "Izquierda",
    angleRight: "Derecha"
  },
  overview: {
    eyebrow: "Valor Comercial y Escenarios",
    title: "Cuatro Motores de Ingresos y Resiliencia en un Solo Armario",
    subtitle: "Construido para reducir los cargos por demanda, maximizar el autoconsumo fotovoltaico en tejados y proteger cargas críticas con un mínimo trabajo civil en el sitio.",
    cards: [
      {
        title: "Afeitado de Picos y Desplazamiento de Carga",
        desc: "Carga automáticamente durante las horas de valle con tarifa baja y descarga durante los costosos periodos de pico utilizando la programación EMS con IA integrada."
      },
      {
        title: "Integración de FV + Almacenamiento",
        desc: "Absorbe el excedente de generación solar para su uso nocturno, mitigando los límites de exportación a la red y acelerando el ROI del proyecto en sitios C&I europeos."
      },
      {
        title: "Gestión de Cargos por Demanda",
        desc: "Limita la extracción máxima de la red con una potencia nominal de 125kW (110% continuo / 120% sobrecarga de 1 min) para evitar costosas penalizaciones por capacidad de la red."
      },
      {
        title: "Energía de Respaldo de Emergencia",
        desc: "Cambia sin problemas al modo VF fuera de la red en tan solo 20 ms con capacidad de carga 100% desequilibrada para mantener las operaciones esenciales en marcha."
      }
    ]
  },
  architecture: {
    eyebrow: "Ingeniería de Sistemas y Seguridad",
    title: "Subsistemas Integrados Diseñados para una Vida Útil de 15 Años",
    subtitle: "Cada armario se entrega ensamblado de fábrica y pre-probado, combinando precisión térmica, protección activa contra incendios y gestión inteligente de borde a nube.",
    items: [
      {
        tag: "Precisión Térmica",
        title: "Refrigeración Líquida y Deshumidificación de 5.0 kW",
        desc: "Las carcasas de los paquetes de baterías de fundición a presión cuentan con canales de refrigeración líquida moldeados integralmente para eliminar el riesgo de fugas. La refrigeración totalmente automática comienza a 29°C y la calefacción a 12°C, utilizando un refrigerante de etilenglicol al 50% con un punto de congelación de -40°C. El deshumidificador incorporado funciona automáticamente entre el inicio al 70% y la parada al 50% de HR.",
        points: [
          "Capacidad de refrigeración de 5.0 kW / calefacción de 2.0 kW",
          "Flujo de circulación nominal: 46.5 L/min @ 60 kPa",
          "Unidad de refrigeración líquida IPX5 (tipo cajón)",
          "Ambiente operativo: -20°C a +50°C"
        ]
      },
      {
        tag: "Seguridad Activa contra Incendios",
        title: "Supresión de Aerosol a Nivel de Paquete + Nivel de Clúster",
        desc: "La defensa de doble capa protege tanto los módulos de batería individuales como todo el armario. Las unidades de paquete activadas térmicamente se disparan a 185±10°C, mientras que los detectores de humo y temperatura a nivel de clúster activan la supresión de aerosol de todo el armario con un tiempo de descarga de ≤15s.",
        points: [
          "Activación dual eléctrico-térmica del paquete (descarga ≤15s)",
          "Protección de clúster: concentración de aerosol de 100 g/m³",
          "Vida útil de supresión de incendios efectiva de 10 años",
          "Válvula de alivio de presión integrada y sensor de fugas de agua"
        ]
      },
      {
        tag: "Conversión de Energía",
        title: "PCS Bidireccional de 125kW y Caja de Control de HV",
        desc: "Compatible con conexión a red de CA trifásica de cuatro hilos de 400V con control PQ para optimización conectada a la red y control VF para respaldo fuera de la red. La caja de alto voltaje integra BCU, circuito de precarga, fusibles y aislamiento rápido para un funcionamiento y mantenimiento seguros.",
        points: [
          "Rango de CC: 615V–950V (Clúster: 728V–949V)",
          "THDi ≤3% a plena carga · Factor de potencia -1 a +1",
          "Sobrecarga: 110% continuo / 120% (1 min)",
          "Refrigeración por aire inteligente · Ruido ≤75 dB · Interno IP20"
        ]
      },
      {
        tag: "Control de Borde + Nube",
        title: "Controlador EMS con IA y Plataforma SCADA en la Nube",
        desc: "Controlador ARM industrial de cuatro núcleos (Broadcom BCM2711, 4GB RAM, 16GB eMMC) conecta BMS, PCS, medidor de potencia Acrel ADL400, refrigeración y seguridad contra incendios localmente, y se sincroniza con la plataforma en la nube para monitoreo remoto, optimización TOU y alertas de O&M.",
        points: [
          "Pantalla táctil local para SCADA en el sitio y depuración",
          "Interfaces: 2×Ethernet, 4×RS485, 2×CAN, 8DI/8DO",
          "4G CAT1 integrado (CAT4 opcional / global)",
          "Estrategias de despacho dinámicas basadas en tarifas y carga"
        ]
      }
    ]
  },
  specs: {
    eyebrow: "Especificaciones Técnicas",
    title: "Datos de Ingeniería de KJ-BESS-125-261L",
    subtitle: "Valores referenciados de la Especificación de Producto V1.2 (2025/12/29). Certificado según IEC62477, IEC61000, IEC62619 y UN38.3.",
    tabs: {
      system: "Sistema",
      battery: "Batería y Paquete",
      pcs: "PCS y CA",
      cooling: "Refrigeración Líquida",
      fire: "Seguridad contra Incendios"
    },
    tables: {
      system: [
        ["Modelo", "KJ-BESS-125-261L"],
        ["Energía Nominal", "261 kWh (261.248 kWh nominales)"],
        ["Energía Utilizable", "≥242 kWh"],
        ["Potencia de Salida Nominal", "125 kW"],
        ["Corriente Nominal de Carga / Descarga de CC", "157 A"],
        ["Temperatura del Entorno de Trabajo", "-20°C ~ 50°C"],
        ["Vida de Diseño", "15 años"],
        ["Protección de Envolvente / Anticorrosión", "IP55 / C4"],
        ["Dimensiones (An × Al × Pr)", "1000 × 2250 × 1350 mm"],
        ["Peso", "≈ 2500 kg"],
        ["Medio de Supresión de Incendios", "Aerosol (Nivel de paquete + clúster)"],
        ["Certificaciones", "IEC62477 / IEC61000 / IEC62619 / UN38.3"]
      ],
      battery: [
        ["Química y Capacidad de la Célula", "LFP 314Ah (3.2V, 1004.8Wh)"],
        ["Dimensiones / Peso de la Célula", "173.7 × 207.2 × 71.7 mm · 5.6 ± 0.3 kg"],
        ["Configuración del Paquete de Baterías", "1P52S · 166.4V · 52.2496 kWh (carcasa de fundición a presión)"],
        ["Rango de Voltaje de Operación del Paquete", "145.6V ~ 187.2V"],
        ["Dimensiones / Peso del Paquete", "790 × 245.5 × 1135 mm · ≈330 kg"],
        ["Configuración del Clúster de Baterías", "5 Paquetes (1P260S) · 260 Células en total"],
        ["Voltaje / Rango Nominal del Clúster", "832V (728V ~ 949V)"],
        ["Potencia Nominal / Peso del Clúster", "130.624 kW · ≈1650 kg"],
        ["Arquitectura BMS", "Dos niveles (BMU + BCU)"],
        ["Voltaje / Corriente Máx. de Caja HV", "1000V / 200A (RS485 a EMS, CAN a PCS/Paquete)"]
      ],
      pcs: [
        ["Potencia de CA Nominal (Conectado a la Red)", "125 kW"],
        ["Capacidad de Sobrecarga", "110% (continuo), 120% (1 min)"],
        ["Rango de Voltaje de CC / Corriente Máx.", "615V ~ 950V / 198A"],
        ["Conexión de CA y Voltaje Nominal", "Trifásico de cuatro hilos, 400V (-15% ~ +10%)"],
        ["Corriente de CA Nominal", "180 A"],
        ["Rango de Frecuencia de la Red", "50Hz / 60Hz ± 2.5Hz"],
        ["THDi / Componente de CC", "≤3% (plena carga) / ≤0.5%"],
        ["Factor de Potencia", "-1 ~ +1"],
        ["Eficiencia Máxima de Conversión", "≥98.5%"],
        ["Tiempo de Conmutación On/Off-Grid", "Mínimo 20 ms"],
        ["Voltaje de Salida Off-Grid / THDu", "400V ± 3% / <3% (carga lineal)"],
        ["Capacidad de Carga Desequilibrada", "100%"]
      ],
      cooling: [
        ["Capacidad de Refrigeración / Calefacción", "5.0 kW refrigeración / 2.0 kW calefacción"],
        ["Especificación del Refrigerante", "Solución acuosa de etilenglicol al 50% (punto de congelación de -40°C)"],
        ["Refrigerante", "R134a"],
        ["Flujo de Circulación Nominal", "46.5 L/min @ 60 kPa"],
        ["Temperatura del Agua de Salida", "18°C"],
        ["Umbrales de Control", "Inicio de refrigeración: 29°C · Inicio de calefacción: 12°C"],
        ["Consumo Máximo de Energía", "3.60 kW (2.50 kW refrigeración / 2.35 kW calefacción)"],
        ["Potencia de la Bomba de Autocirculación", "0.25 kW"],
        ["Suministro Eléctrico", "220~240V CA, 50/60Hz (máx 19.2A)"],
        ["Dimensiones / Peso (seco)", "700 × 900 × 245 mm · 75 kg (tipo cajón)"],
        ["Protección / Altitud", "IPX5 (armario exterior IP55) · hasta 4000m"]
      ],
      fire: [
        ["Activación a Nivel de Paquete", "Inicio dual eléctrico-térmico (185 ± 10°C)"],
        ["Descarga / Cobertura a Nivel de Paquete", "≤15 s · Volumen de protección de 2 m³"],
        ["Peso / Tamaño de la Unidad a Nivel de Paquete", "380 ± 40 g · 155 × 104 × 16 mm"],
        ["Sensores a Nivel de Clúster", "Detectores compuestos de humo y calor"],
        ["Temp. de Activación a Nivel de Clúster", "180 ± 10°C (corriente de activación CC ≥700 mA)"],
        ["Retraso / Descarga a Nivel de Clúster", "Retraso ≤5 s · Duración de descarga ≤15 s"],
        ["Concentración a Nivel de Clúster", "100 g/m³ (cobertura de 1.5 m³ por unidad)"],
        ["Peso / Tamaño de la Unidad a Nivel de Clúster", "1.5 kg · Φ76 × 130 mm"],
        ["Vida Útil Efectiva", "10 años (tanto unidades de paquete como de clúster)"]
      ]
    }
  },
  caseStudy: {
    eyebrow: "Despliegue Comprobado en Europa",
    title: "Afeitado de Picos y Desplazamiento de Carga en Hotelería — Polonia",
    desc: "Un hotel en Polonia se enfrentaba a altas facturas mensuales de electricidad impulsadas por una demanda concentrada durante las horas de tarifa punta. El despliegue de un BESS refrigerado por líquido KONJA de 125kW / 261kWh permitió el arbitraje automatizado y la optimización de la demanda.",
    highlights: [
      "La carga en horas valle almacena automáticamente la electricidad de red de bajo costo durante la noche.",
      "La descarga en horas punta compensa las altas tarifas durante los picos de ocupación diurnos y vespertinos.",
      "El EMS con IA integrado gestiona los horarios de forma dinámica sin intervención manual."
    ],
    cta: "Solicitar una Solución Similar"
  },
  inquiry: {
    eyebrow: "Consulta de Proyecto B2B",
    title: "Obtenga una Cotización Personalizada y Paquete Técnico",
    subtitle: "Comparta la capacidad de su proyecto y el país de destino. Nuestro equipo de ventas de ingeniería responderá directamente con la ficha técnica, tiempo de entrega, precios CIF/DDP y estimación de ROI.",
    directTitle: "Contacto Directo",
    emailLabel: "Correo Electrónico Comercial",
    whatsappLabel: "WhatsApp / Directo",
    websiteLabel: "Sitio Web Oficial",
    commitmentTitle: "Compromiso de Respuesta",
    commitmentText: "Respuesta inicial de ingeniería dentro de las 12 horas hábiles (Lun–Sáb, UTC+8) incluyendo PDF de especificación de producto y cotización indicativa.",
    form: {
      company: "Nombre de la Empresa *",
      companyPlaceholder: "ej., SolarTech GmbH",
      country: "País / Región *",
      countryPlaceholder: "ej., Alemania, Polonia, Italia",
      capacity: "Capacidad del Proyecto *",
      capacityOptions: [
        "1 unidad (125kW / 261kWh)",
        "2–4 unidades (522 kWh – 1.04 MWh)",
        "5–10 unidades (1.3 – 2.6 MWh)",
        "Servicio público / Contenedorizado (> 2.6 MWh)",
        "Distribuidor / Muestra de Prueba"
      ],
      email: "Correo Electrónico de Trabajo *",
      emailPlaceholder: "nombre@empresa.com",
      phone: "WhatsApp / Teléfono *",
      phonePlaceholder: "+49 170 1234567",
      message: "Notas del Proyecto (Opcional)",
      messagePlaceholder: "Voltaje de red, sitio interior/exterior, capacidad fotovoltaica, fecha objetivo de entrega...",
      submit: "Enviar Consulta de Proyecto",
      submitting: "Enviando...",
      successTitle: "Consulta Recibida con Éxito",
      successText: "Gracias por ponerse en contacto con KONJA POWER. Nuestro equipo se comunicará con usted en breve por correo electrónico o WhatsApp.",
      errorTitle: "Envío Fallido",
      errorText: "Por favor, verifique su conexión o envíenos un correo directamente a Tim@konjapower.com."
    }
  },
  footer: {
    copyright: "© 2026 KONJA POWER — Shenzhen Konja Green Power Technology Co., Ltd.",
    address: "Room 7018, Derong Bldg, Longgang Avenue, Longgang District, Shenzhen, China"
  }
};