window.I18N_DATA = window.I18N_DATA || {};
window.I18N_DATA.pt = {
  meta: {
    title: "KONJA POWER | Armário BESS C&I 125kW/261kWh Refrigerado a Líquido",
    description: "Sistema de armazenamento de energia tudo-em-um 125kW / 261kWh refrigerado a líquido para instaladores solares, EPCs e indústrias na Europa.",
    keywords: "armazenamento energia 125kW 261kWh, BESS comercial industrial, refrigeração líquida, peak shaving, KONJA POWER"
  },
  nav: {
    overview: "Aplicações",
    architecture: "Arquitetura",
    specs: "Especificações",
    caseStudy: "Estudo de Caso",
    inquiry: "Contato",
    cta: "Obter uma Cotação"
  },
  hero: {
    badge: "Modelo KJ-BESS-125-261L · Exterior IP55 · Anticorrosão C4",
    titleStart: "Refrigerado a Líquido de 125kW / 261kWh",
    titleHighlight: "Armário BESS C&I All-in-One",
    subtitle: "Projetado para instaladores solares europeus e globais, EPCs e instalações comerciais e industriais. Integra 5 módulos LFP de 314Ah, PCS bidirecional de 125kW, refrigeração líquida, supressão de incêndio por aerossol de nível duplo e EMS com IA em uma área compacta de 1,35 m².",
    primaryCta: "Solicitar Cotação B2B",
    secondaryCta: "Ver Especificações Técnicas",
    stats: [
      { value: "261,2 kWh", label: "Energia Nominal (≥242 kWh Útil)" },
      { value: "125 kW", label: "Potência de Saída CA Nominal" },
      { value: "≥98,5%", label: "Eficiência Máx. do PCS" },
      { value: "20 ms", label: "Comutação Mín. On/Off-Grid" }
    ],
    angleFront: "Frente",
    angleLeft: "Esquerda",
    angleRight: "Direita"
  },
  overview: {
    eyebrow: "Valor Comercial e Cenários",
    title: "Quatro Motores de Receita e Resiliência em um Único Armário",
    subtitle: "Construído para reduzir tarifas de pico, maximizar o autoconsumo fotovoltaico na cobertura e proteger cargas críticas com o mínimo de obras civis no local.",
    cards: [
      {
        title: "Peak Shaving e Deslocamento de Carga",
        desc: "Carrega automaticamente durante as horas de vazio com tarifas baixas e descarrega durante as janelas de pico caras usando o agendamento de EMS com IA integrado."
      },
      {
        title: "Integração de FV + Armazenamento",
        desc: "Absorve o excedente de geração solar para uso noturno, mitigando os limites de exportação para a rede e acelerando o ROI do projeto em locais C&I europeus."
      },
      {
        title: "Gerenciamento de Demanda",
        desc: "Limita o consumo máximo da rede com saída nominal de 125 kW (110% contínuo / 120% sobrecarga de 1 min) para evitar penalidades de capacidade de concessionária dispendiosas."
      },
      {
        title: "Energia de Backup de Emergência",
        desc: "Muda perfeitamente para o modo VF fora da rede (off-grid) em apenas 20 ms com capacidade de carga 100% desbalanceada para manter as operações essenciais funcionando."
      }
    ]
  },
  architecture: {
    eyebrow: "Engenharia de Sistemas e Segurança",
    title: "Subsistemas Integrados Projetados para 15 Anos de Vida Útil",
    subtitle: "Cada armário é enviado montado de fábrica e pré-testado, combinando precisão térmica, proteção ativa contra incêndio e gerenciamento inteligente de ponta a nuvem.",
    items: [
      {
        tag: "Precisão Térmica",
        title: "Refrigeração Líquida e Desumidificação de 5,0 kW",
        desc: "Os gabinetes dos packs de bateria fundidos sob pressão possuem canais de refrigeração líquida moldados integralmente para eliminar o risco de vazamento. O resfriamento totalmente automático inicia a 29°C e o aquecimento a 12°C, utilizando refrigerante de etilenoglicol a 50% com ponto de congelamento de -40°C. O desumidificador integrado funciona automaticamente entre o início de 70% e a parada de 50% de UR.",
        points: [
          "Capacidade de refrigeração de 5,0 kW / aquecimento de 2,0 kW",
          "Vazão de circulação nominal: 46,5 L/min a 60 kPa",
          "Unidade de refrigeração líquida IPX5 (tipo gaveta)",
          "Ambiente operacional: -20°C a +50°C"
        ]
      },
      {
        tag: "Segurança Contra Incêndio Ativa",
        title: "Supressão de Aerossol em Nível de Pack + Nível de Cluster",
        desc: "A defesa de camada dupla protege tanto os módulos de bateria individuais quanto o armário completo. As unidades de pack ativadas termicamente disparam a 185±10°C, enquanto os detectores de fumaça e temperatura em nível de cluster acionam a supressão de aerossol em todo o armário com tempo de descarga ≤15s.",
        points: [
          "Ativação elétrica-térmica dupla do pack (descarga ≤15s)",
          "Proteção de cluster: concentração de aerossol de 100 g/m³",
          "Vida útil efetiva de supressão de incêndio de 10 anos",
          "Válvula de alívio de pressão integrada e sensor de vazamento de água"
        ]
      },
      {
        tag: "Conversão de Energia",
        title: "PCS Bidirecional de 125kW e Caixa de Controle HV",
        desc: "Suporta conexão à rede CA trifásica de quatro fios de 400V com controle PQ para otimização conectada à rede e controle VF para backup fora da rede. A caixa de alta tensão integra BCU, circuito de pré-carga, fusíveis e isolamento rápido para operação e manutenção seguras.",
        points: [
          "Faixa CC: 615V–950V (Cluster: 728V–949V)",
          "THDi ≤3% em carga total · Fator de potência -1 a +1",
          "Sobrecarga: 110% contínuo / 120% (1 min)",
          "Resfriamento a ar inteligente · ruído ≤75 dB · IP20 interno"
        ]
      },
      {
        tag: "Controle de Borda + Nuvem",
        title: "Controlador EMS com IA e Plataforma SCADA em Nuvem",
        desc: "Controlador ARM quad-core industrial (Broadcom BCM2711, 4GB RAM, 16GB eMMC) conecta BMS, PCS, medidor de energia Acrel ADL400, refrigeração e segurança contra incêndio localmente e sincroniza com a plataforma em nuvem para monitoramento remoto, otimização de TOU e alertas de O&M.",
        points: [
          "Tela sensível ao toque local para SCADA e depuração no local",
          "Interfaces: 2×Ethernet, 4×RS485, 2×CAN, 8DI/8DO",
          "4G CAT1 integrado (CAT4 opcional / global)",
          "Estratégias de despacho dinâmico baseadas em tarifa e carga"
        ]
      }
    ]
  },
  specs: {
    eyebrow: "Especificações Técnicas",
    title: "Dados de Engenharia do KJ-BESS-125-261L",
    subtitle: "Valores referenciados na Especificação de Produto V1.2 (29/12/2025). Certificado conforme IEC62477, IEC61000, IEC62619 e UN38.3.",
    tabs: {
      system: "Sistema",
      battery: "Bateria e Pack",
      pcs: "PCS e CA",
      cooling: "Refrigeração Líquida",
      fire: "Segurança Contra Incêndio"
    },
    tables: {
      system: [
        ["Modelo", "KJ-BESS-125-261L"],
        ["Energia Nominal", "261 kWh (261,248 kWh nominais)"],
        ["Energia Útil", "≥242 kWh"],
        ["Potência Nominal de Saída", "125 kW"],
        ["Corrente Nominal de Carga / Descarga CC", "157 A"],
        ["Temperatura do Ambiente de Trabalho", "-20°C ~ 50°C"],
        ["Vida Útil de Projeto", "15 anos"],
        ["Proteção do Gabinete / Anticorrosão", "IP55 / C4"],
        ["Dimensões (L × A × P)", "1000 × 2250 × 1350 mm"],
        ["Peso", "≈ 2500 kg"],
        ["Meio de Supressão de Incêndio", "Aerossol (nível de Pack + Cluster)"],
        ["Certificações", "IEC62477 / IEC61000 / IEC62619 / UN38.3"]
      ],
      battery: [
        ["Química e Capacidade da Célula", "LFP 314Ah (3,2V, 1004,8Wh)"],
        ["Dimensões / Peso da Célula", "173,7 × 207,2 × 71,7 mm · 5,6 ± 0,3 kg"],
        ["Configuração do Pack de Bateria", "1P52S · 166,4V · 52,2496 kWh (invólucro fundido sob pressão)"],
        ["Faixa de Tensão Operacional do Pack", "145,6V ~ 187,2V"],
        ["Dimensões / Peso do Pack", "790 × 245,5 × 1135 mm · ≈330 kg"],
        ["Configuração do Cluster de Bateria", "5 Packs (1P260S) · Total de 260 Células"],
        ["Tensão Nominal / Faixa do Cluster", "832V (728V ~ 949V)"],
        ["Potência Nominal / Peso do Cluster", "130,624 kW · ≈1650 kg"],
        ["Arquitetura do BMS", "Dois níveis (BMU + BCU)"],
        ["Tensão / Corrente Máx. da Caixa HV", "1000V / 200A (RS485 para EMS, CAN para PCS/Pack)"]
      ],
      pcs: [
        ["Potência CA Nominal (On-Grid)", "125 kW"],
        ["Capacidade de Sobrecarga", "110% (contínuo), 120% (1 min)"],
        ["Faixa de Tensão CC / Corrente Máx.", "615V ~ 950V / 198A"],
        ["Conexão CA e Tensão Nominal", "Trifásica de quatro fios, 400V (-15% ~ +10%)"],
        ["Corrente CA Nominal", "180 A"],
        ["Faixa de Frequência da Rede", "50Hz / 60Hz ± 2,5Hz"],
        ["THDi / Componente CC", "≤3% (carga total) / ≤0,5%"],
        ["Fator de Potência", "-1 ~ +1"],
        ["Eficiência Máx. de Conversão", "≥98,5%"],
        ["Tempo de Comutação On/Off-Grid", "Mínimo de 20 ms"],
        ["Tensão de Saída Off-Grid / THDu", "400V ± 3% / <3% (carga linear)"],
        ["Capacidade de Carga Desbalanceada", "100%"]
      ],
      cooling: [
        ["Capacidade de Refrigeração / Aquecimento", "Refrigeração de 5,0 kW / aquecimento de 2,0 kW"],
        ["Especificação do Líquido de Arrefecimento", "Solução aquosa de etilenoglicol a 50% (ponto de congelamento de -40°C)"],
        ["Refrigerante", "R134a"],
        ["Vazão Circulante Nominal", "46,5 L/min a 60 kPa"],
        ["Temperatura da Água de Saída", "18°C"],
        ["Limites de Controle", "Início de refrigeração: 29°C · Início de aquecimento: 12°C"],
        ["Consumo Máx. de Energia", "3,60 kW (2,50 kW refrigeração / 2,35 kW aquecimento)"],
        ["Potência da Bomba de Autocirculação", "0,25 kW"],
        ["Fonte de Alimentação", "220~240V CA, 50/60Hz (máx. 19,2A)"],
        ["Dimensões / Peso (seco)", "700 × 900 × 245 mm · 75 kg (tipo gaveta)"],
        ["Proteção / Altitude", "IPX5 (armário externo IP55) · até 4000m"]
      ],
      fire: [
        ["Ativação em Nível de Pack", "Início elétrico-térmico duplo (185 ± 10°C)"],
        ["Descarga / Cobertura em Nível de Pack", "≤15 s · volume de proteção de 2 m³"],
        ["Peso / Tamanho da Unidade em Nível de Pack", "380 ± 40 g · 155 × 104 × 16 mm"],
        ["Sensores em Nível de Cluster", "Detectores compostos de fumaça e calor"],
        ["Temp. de Ativação em Nível de Cluster", "180 ± 10°C (corrente de ativação CC ≥700 mA)"],
        ["Atraso / Descarga em Nível de Cluster", "Atraso de ≤5 s · duração da descarga ≤15 s"],
        ["Concentração em Nível de Cluster", "100 g/m³ (cobertura de 1,5 m³ por unidade)"],
        ["Peso / Tamanho da Unidade em Nível de Cluster", "1,5 kg · Φ76 × 130 mm"],
        ["Vida Útil Efetiva", "10 anos (unidades de pack e cluster)"]
      ]
    }
  },
  caseStudy: {
    eyebrow: "Implantação Comprovada na Europa",
    title: "Peak Shaving e Deslocamento de Carga em Hotelaria — Polônia",
    desc: "Um hotel na Polônia enfrentava contas de eletricidade mensais elevadas, impulsionadas pela demanda concentrada durante as horas de tarifa de pico. A implantação de um BESS refrigerado a líquido KONJA de 125kW / 261kWh permitiu arbitragem automatizada e otimização de demanda.",
    highlights: [
      "O carregamento fora de pico armazena automaticamente eletricidade da rede de baixo custo durante a noite.",
      "A descarga em horário de pico compensa tarifas altas durante o dia e picos de ocupação à noite.",
      "O EMS com IA integrado gerencia cronogramas dinamicamente sem intervenção manual."
    ],
    cta: "Solicitar uma Solução Semelhante"
  },
  inquiry: {
    eyebrow: "Consulta de Projeto B2B",
    title: "Obtenha uma Cotação Personalizada e um Pacote Técnico",
    subtitle: "Compartilhe a capacidade do seu projeto e o país de destino. Nossa equipe de vendas de engenharia responde diretamente com ficha técnica, prazo de entrega, preços CIF/DDP e estimativa de ROI.",
    directTitle: "Contato Direto",
    emailLabel: "E-mail Comercial",
    whatsappLabel: "WhatsApp / Direto",
    websiteLabel: "Site Oficial",
    commitmentTitle: "Compromisso de Resposta",
    commitmentText: "Resposta inicial de engenharia em até 12 horas úteis (Seg–Sáb, UTC+8) incluindo PDF de especificação do produto e cotação indicativa.",
    form: {
      company: "Nome da Empresa *",
      companyPlaceholder: "ex.: SolarTech GmbH",
      country: "País / Região *",
      countryPlaceholder: "ex.: Alemanha, Polônia, Itália",
      capacity: "Capacidade do Projeto *",
      capacityOptions: [
        "1 unidade (125kW / 261kWh)",
        "2–4 unidades (522 kWh – 1,04 MWh)",
        "5–10 unidades (1,3 – 2,6 MWh)",
        "Utilitário / Em contêiner (> 2,6 MWh)",
        "Distribuidor / Amostra de Teste"
      ],
      email: "E-mail Profissional *",
      emailPlaceholder: "nome@empresa.com",
      phone: "WhatsApp / Telefone *",
      phonePlaceholder: "+49 170 1234567",
      message: "Notas do Projeto (Opcional)",
      messagePlaceholder: "Tensão da rede, local interno/externo, capacidade FV, data de entrega desejada...",
      submit: "Enviar Consulta de Projeto",
      submitting: "Enviando...",
      successTitle: "Consulta Recebida com Sucesso",
      successText: "Obrigado por entrar em contato com a KONJA POWER. Nossa equipe entrará em contato em breve por e-mail ou WhatsApp.",
      errorTitle: "Falha no Envio",
      errorText: "Verifique sua conexão ou envie um e-mail diretamente para Tim@konjapower.com."
    }
  },
  footer: {
    copyright: "© 2026 KONJA POWER — Shenzhen Konja Green Power Technology Co., Ltd.",
    address: "Room 7018, Derong Bldg, Longgang Avenue, Longgang District, Shenzhen, China"
  }
};