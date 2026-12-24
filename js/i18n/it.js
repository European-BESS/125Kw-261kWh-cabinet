window.I18N_DATA = window.I18N_DATA || {};
window.I18N_DATA.it = {
  meta: {
    title: "KONJA POWER | Armadio BESS C&I 125kW/261kWh Raffreddato a Liquido (KJ-BESS-125-261L)",
    description: "Sistema di accumulo di energia all-in-one 125kW / 261kWh raffreddato a liquido per installatori fotovoltaici, EPC e aziende in Europa. IP55, antincendio ad aerosol, AI EMS.",
    keywords: "accumulo energia 125kW 261kWh, BESS commerciale industriale, raffreddamento a liquido, peak shaving, fotovoltaico accumulo, KONJA POWER"
  },
  nav: {
    overview: "Applicazioni",
    architecture: "Architettura",
    specs: "Specifiche",
    caseStudy: "Caso Studio",
    inquiry: "Contatti",
    cta: "Richiedi un Preventivo"
  },
  hero: {
    badge: "Modello KJ-BESS-125-261L · IP55 da Esterno · Anticorrosione C4",
    titleStart: "125kW / 261kWh a Raffreddamento a Liquido",
    titleHighlight: "Armadio BESS C&I All-in-One",
    subtitle: "Progettato per installatori fotovoltaici, EPC e strutture commerciali e industriali europee e globali. Integra 5 moduli LFP da 314Ah, PCS bidirezionale da 125kW, raffreddamento a liquido, soppressione antincendio ad aerosol a doppio livello e EMS basato su intelligenza artificiale in un ingombro compatto di 1,35 m².",
    primaryCta: "Richiedi Preventivo B2B",
    secondaryCta: "Visualizza Specifiche Tecniche",
    stats: [
      { value: "261.2 kWh", label: "Energia Nominale (≥242 kWh Utilizzabili)" },
      { value: "125 kW", label: "Potenza di Uscita CA Nominale" },
      { value: "≥98,5%", label: "Efficienza Massima PCS" },
      { value: "20 ms", label: "Min. Commutazione On/Off-Grid" }
    ],
    angleFront: "Anteriore",
    angleLeft: "Sinistra",
    angleRight: "Destra"
  },
  overview: {
    eyebrow: "Valore Commerciale e Scenari",
    title: "Quattro Motori di Ricavo e Resilienza in un Unico Armadio",
    subtitle: "Costruito per ridurre i costi di picco (demand charges), massimizzare l'autoconsumo fotovoltaico da tetto e proteggere i carichi critici con un lavoro civile in loco minimo.",
    cards: [
      {
        title: "Peak Shaving e Load Shifting",
        desc: "Si ricarica automaticamente durante le ore di minor carico a tariffa ridotta e si scarica durante le costose finestre di picco utilizzando la pianificazione EMS IA integrata."
      },
      {
        title: "Integrazione FV + Accumulo",
        desc: "Assorbe la generazione solare in eccesso per l'uso serale, mitigando i limiti di immissione in rete e accelerando il ROI del progetto nei siti C&I europei."
      },
      {
        title: "Gestione dei Costi di Picco (Demand Charge)",
        desc: "Limita il prelievo massimo dalla rete con una potenza nominale di 125kW (sovraccarico continuo al 110% / 120% per 1 min) per evitare costose penali di capacità da parte del gestore di rete."
      },
      {
        title: "Alimentazione di Riserva d'Emergenza",
        desc: "Commuta senza interruzioni in modalità VF off-grid in appena 20 ms con capacità di carico sbilanciato al 100% per mantenere operative le attività essenziali."
      }
    ]
  },
  architecture: {
    eyebrow: "Ingegneria di Sistema e Sicurezza",
    title: "Sottosistemi Integrati Progettati per una Vita Utile di 15 Anni",
    subtitle: "Ciascun armadio viene spedito assemblato in fabbrica e pre-testato, combinando precisione termica, protezione antincendio attiva e gestione intelligente edge-to-cloud.",
    items: [
      {
        tag: "Precisione Termica",
        title: "Raffreddamento a Liquido da 5,0 kW e Deumidificazione",
        desc: "Gli alloggiamenti dei pacchi batteria pressofusi presentano canali di raffreddamento a liquido stampati integralmente per eliminare il rischio di perdite. Il raffreddamento completamente automatico si avvia a 29°C e il riscaldamento a 12°C, utilizzando un liquido refrigerante al 50% di glicole etilenico con punto di congelamento a -40°C. Il deumidificatore integrato si attiva automaticamente tra il 70% di avvio e il 50% di arresto dell'umidità relativa.",
        points: [
          "Capacità di raffreddamento 5,0 kW / riscaldamento 2,0 kW",
          "Portata di circolazione nominale: 46,5 L/min @ 60 kPa",
          "Unità di raffreddamento a liquido IPX5 (tipo a cassetto)",
          "Temperatura ambiente operativa: da -20°C a +50°C"
        ]
      },
      {
        tag: "Sicurezza Antincendio Attiva",
        title: "Soppressione ad Aerosol a Livello di Pacco + Cluster",
        desc: "La difesa a doppio strato protegge sia i singoli moduli batteria che l'intero armadio. Le unità a pacco ad attivazione termica si innescano a 185±10°C, mentre i rilevatori di fumo e temperatura a livello di cluster attivano la soppressione ad aerosol dell'intero armadio con un tempo di scarica ≤15s.",
        points: [
          "Attivazione del pacco elettro-termica doppia (scarica ≤15s)",
          "Protezione del cluster: concentrazione di aerosol 100 g/m³",
          "Durata effettiva della soppressione antincendio di 10 anni",
          "Valvola di sfiato della pressione e sensore di perdite d'acqua integrati"
        ]
      },
      {
        tag: "Conversione di Potenza",
        title: "PCS Bidirezionale da 125kW e Box di Controllo Alta Tensione",
        desc: "Supporta la connessione alla rete CA trifase a quattro fili da 400V con controllo PQ per l'ottimizzazione connessa alla rete e controllo VF per il backup off-grid. Il box ad alta tensione integra BCU, circuito di pre-carica, fusibili e isolamento rapido per un funzionamento e una manutenzione sicuri.",
        points: [
          "Gamma CC: 615V–950V (Cluster: 728V–949V)",
          "THDi ≤3% a pieno carico · Fattore di potenza da -1 a +1",
          "Sovraccarico: 110% continuo / 120% (1 min)",
          "Raffreddamento ad aria intelligente · Rumore ≤75 dB · IP20 interno"
        ]
      },
      {
        tag: "Controllo Edge + Cloud",
        title: "Controller EMS IA e Piattaforma SCADA Cloud",
        desc: "Controller industriale ARM quad-core (Broadcom BCM2711, 4GB RAM, 16GB eMMC) collega BMS, PCS, contatore di energia Acrel ADL400, raffreddamento e sicurezza antincendio localmente e si sincronizza con la piattaforma cloud per il monitoraggio remoto, l'ottimizzazione TOU e gli avvisi di O&M.",
        points: [
          "Touchscreen locale per SCADA e debug in loco",
          "Interfacce: 2×Ethernet, 4×RS485, 2×CAN, 8DI/8DO",
          "4G CAT1 integrato (CAT4 opzionale / globale)",
          "Strategie di dispacciamento dinamiche basate su tariffe e carico"
        ]
      }
    ]
  },
  specs: {
    eyebrow: "Specifiche Tecniche",
    title: "Dati Ingegneristici KJ-BESS-125-261L",
    subtitle: "Valori tratti dalla Specifiche di Prodotto V1.2 (29/12/2025). Certificato secondo IEC62477, IEC61000, IEC62619 e UN38.3.",
    tabs: {
      system: "Sistema",
      battery: "Batteria e Pacco",
      pcs: "PCS e CA",
      cooling: "Raffreddamento a Liquido",
      fire: "Sicurezza Antincendio"
    },
    tables: {
      system: [
        ["Modello", "KJ-BESS-125-261L"],
        ["Energia Nominale", "261 kWh (261,248 kWh nominali)"],
        ["Energia Utilizzabile", "≥242 kWh"],
        ["Potenza di Uscita Nominale", "125 kW"],
        ["Corrente di Carica / Scarica CC Nominale", "157 A"],
        ["Temperatura dell'Ambiente di Lavoro", "-20°C ~ 50°C"],
        ["Vita di Progetto", "15 anni"],
        ["Protezione Involucro / Anticorrosione", "IP55 / C4"],
        ["Dimensioni (L × A × P)", "1000 × 2250 × 1350 mm"],
        ["Peso", "≈ 2500 kg"],
        ["Mezzo Antincendio", "Aerosol (Livello pacco + cluster)"],
        ["Certificazioni", "IEC62477 / IEC61000 / IEC62619 / UN38.3"]
      ],
      battery: [
        ["Chimica e Capacità delle Celle", "LFP 314Ah (3,2V, 1004,8Wh)"],
        ["Dimensioni / Peso delle Celle", "173,7 × 207,2 × 71,7 mm · 5,6 ± 0,3 kg"],
        ["Configurazione del Pacco Batteria", "1P52S · 166,4V · 52,2496 kWh (alloggiamento pressofuso)"],
        ["Intervallo di Tensione Operativa del Pacco", "145,6V ~ 187,2V"],
        ["Dimensioni / Peso del Pacco", "790 × 245,5 × 1135 mm · ≈330 kg"],
        ["Configurazione del Cluster di Batterie", "5 Pacchi (1P260S) · 260 Celle totali"],
        ["Tensione Nominale / Intervallo del Cluster", "832V (728V ~ 949V)"],
        ["Potenza Nominale / Peso del Cluster", "130,624 kW · ≈1650 kg"],
        ["Architettura BMS", "A due livelli (BMU + BCU)"],
        ["Tensione / Corrente Max. Box HV", "1000V / 200A (RS485 verso EMS, CAN verso PCS/Pacco)"]
      ],
      pcs: [
        ["Potenza CA Nominale (On-Grid)", "125 kW"],
        ["Capacità di Sovraccarico", "110% (continuo), 120% (1 min)"],
        ["Intervallo Tensione CC / Corrente Max.", "615V ~ 950V / 198A"],
        ["Connessione CA e Tensione Nominale", "Trifase a quattro fili, 400V (-15% ~ +10%)"],
        ["Corrente CA Nominale", "180 A"],
        ["Intervallo di Frequenza della Rete", "50Hz / 60Hz ± 2,5Hz"],
        ["THDi / Componente CC", "≤3% (pieno carico) / ≤0,5%"],
        ["Fattore di Potenza", "-1 ~ +1"],
        ["Efficienza Massima di Conversione", "≥98,5%"],
        ["Tempo di Commutazione On/Off-Grid", "Minimo 20 ms"],
        ["Tensione di Uscita Off-Grid / THDu", "400V ± 3% / <3% (carico lineare)"],
        ["Capacità di Carico Sbilanciato", "100%"]
      ],
      cooling: [
        ["Capacità di Raffreddamento / Riscaldamento", "Raffreddamento 5,0 kW / riscaldamento 2,0 kW"],
        ["Specifiche del Liquido Refrigerante", "Soluzione acquosa al 50% di glicole etilenico (punto di congelamento -40°C)"],
        ["Refrigerante", "R134a"],
        ["Portata di Circolazione Nominale", "46,5 L/min @ 60 kPa"],
        ["Temperatura dell'Acqua in Uscita", "18°C"],
        ["Soglie di Controllo", "Avvio raffreddamento: 29°C · Avvio riscaldamento: 12°C"],
        ["Consumo Energetico Max.", "3,60 kW (2,50 kW raffreddamento / 2,35 kW riscaldamento)"],
        ["Potenza Pompa di Autocircolazione", "0,25 kW"],
        ["Alimentazione Elettrica", "220~240V CA, 50/60Hz (max 19,2A)"],
        ["Dimensioni / Peso (a secco)", "700 × 900 × 245 mm · 75 kg (tipo a cassetto)"],
        ["Protezione / Altitudine", "IPX5 (armadio da esterno IP55) · fino a 4000m"]
      ],
      fire: [
        ["Attivazione a Livello di Pacco", "Avvio elettro-termico doppio (185 ± 10°C)"],
        ["Scarica / Copertura a Livello di Pacco", "≤15 s · volume di protezione 2 m³"],
        ["Peso / Dimensioni Unità a Livello di Pacco", "380 ± 40 g · 155 × 104 × 16 mm"],
        ["Sensori a Livello di Cluster", "Rilevatori combinati di fumo e calore"],
        ["Temp. di Attivazione a Livello di Cluster", "180 ± 10°C (corrente di attivazione CC ≥700 mA)"],
        ["Ritardo / Scarica a Livello di Cluster", "Ritardo ≤5 s · durata di scarica ≤15 s"],
        ["Concentrazione a Livello di Cluster", "100 g/m³ (copertura 1,5 m³ per unità)"],
        ["Peso / Dimensioni Unità a Livello di Cluster", "1,5 kg · Φ76 × 130 mm"],
        ["Durata Effettiva", "10 anni (sia per le unità a pacco che a cluster)"]
      ]
    }
  },
  caseStudy: {
    eyebrow: "Installazione Collaudata in Europa",
    title: "Peak Shaving e Load Shifting per il Settore Alberghiero — Polonia",
    desc: "Un hotel in Polonia affrontava bollette elettriche mensili elevate guidate da una domanda concentrata durante le ore a tariffa di picco. L'installazione di un BESS a raffreddamento a liquido KONJA da 125kW / 261kWh ha consentito l'arbitraggio automatizzato e l'ottimizzazione della domanda.",
    highlights: [
      "La ricarica fuori di picco immagazzina automaticamente l'elettricità di rete a basso costo durante la notte.",
      "La scarica nelle ore di punta compensa le tariffe elevate durante i picchi di occupazione diurni e serali.",
      "L'EMS IA integrato gestisce i programmi in modo dinamico senza intervento manuale."
    ],
    cta: "Richiedi una Soluzione Simile"
  },
  inquiry: {
    eyebrow: "Richiesta Progetto B2B",
    title: "Ottieni un Preventivo su Misura e un Pacchetto Tecnico",
    subtitle: "Condividi la capacità del tuo progetto e il paese di destinazione. Il nostro team di vendita tecnica risponderà direttamente con scheda tecnica, tempi di consegna, prezzi CIF/DDP e stima del ROI.",
    directTitle: "Contatto Diretto",
    emailLabel: "Email Aziendale",
    whatsappLabel: "WhatsApp / Diretto",
    websiteLabel: "Sito Web Ufficiale",
    commitmentTitle: "Impegno di Risposta",
    commitmentText: "Risposta tecnica iniziale entro 12 ore lavorative (Lun–Sab, UTC+8) inclusi PDF delle specifiche di prodotto e preventivo indicativo.",
    form: {
      company: "Nome Azienda *",
      companyPlaceholder: "es., SolarTech GmbH",
      country: "Paese / Regione *",
      countryPlaceholder: "es., Germania, Polonia, Italia",
      capacity: "Capacità del Progetto *",
      capacityOptions: [
        "1 unità (125kW / 261kWh)",
        "2–4 unità (522 kWh – 1,04 MWh)",
        "5–10 unità (1,3 – 2,6 MWh)",
        "Utility / Containerizzato (> 2,6 MWh)",
        "Distributore / Campione di Prova"
      ],
      email: "Email Lavorativa *",
      emailPlaceholder: "nome@azienda.com",
      phone: "WhatsApp / Telefono *",
      phonePlaceholder: "+49 170 1234567",
      message: "Note sul Progetto (Opzionale)",
      messagePlaceholder: "Tensione di rete, sito interno/esterno, capacità fotovoltaica, data di consegna desiderata...",
      submit: "Invia Richiesta di Progetto",
      submitting: "Invio in corso...",
      successTitle: "Richiesta Ricevuta con Successo",
      successText: "Grazie per aver contattato KONJA POWER. Il nostro team ti ricontatterà a breve via email o WhatsApp.",
      errorTitle: "Invio Non Riuscito",
      errorText: "Verifica la tua connessione o inviaci un'email direttamente a Tim@konjapower.com."
    }
  },
  footer: {
    copyright: "© 2026 KONJA POWER — Shenzhen Konja Green Power Technology Co., Ltd.",
    address: "Room 7018, Derong Bldg, Longgang Avenue, Longgang District, Shenzhen, Cina"
  }
};