window.I18N_DATA = window.I18N_DATA || {};
window.I18N_DATA.da = {
  meta: {
    title: "KONJA POWER | 125kW/261kWh Væskekølet Erhvervs Batterilager (BESS)",
    description: "Alt-i-én 125kW / 261kWh væskekølet kommerciel og industriel energilagring til solcelleinstallatører, EPC og virksomheder i Europa.",
    keywords: "batterilager 125kW 261kWh, erhverv energilagring, væskekølet BESS, peak shaving, KONJA POWER"
  },
  nav: {
    overview: "Anvendelser",
    architecture: "Arkitektur",
    specs: "Specifikationer",
    caseStudy: "Cases",
    inquiry: "Kontakt",
    cta: "Få et tilbud"
  },
  hero: {
    badge: "Model KJ-BESS-125-261L · IP55 Udendørs · C4 Antikorrosion",
    titleStart: "125kW / 261kWh Væskekølet",
    titleHighlight: "Alt-i-en C&I BESS-skab",
    subtitle: "Udviklet til europæiske og globale solcelleinstallatører, EPC'er samt kommercielle og industrielle faciliteter. Integrerer 5×314Ah LFP-moduler, 125kW tovejs-PCS, væskekøling, dobbeltniveaus aerosol-brandslukning og AI EMS i et kompakt fodaftryk på 1,35 m².",
    primaryCta: "Anmod om B2B-tilbud",
    secondaryCta: "Se tekniske specifikationer",
    stats: [
      { value: "261,2 kWh", label: "Nominel energi (≥242 kWh brugbar)" },
      { value: "125 kW", label: "Nominel vekselstrømudgang" },
      { value: "≥98,5%", label: "Maks. PCS-virkningsgrad" },
      { value: "20 ms", label: "Min. on/off-grid skift" }
    ],
    angleFront: "For",
    angleLeft: "Venstre",
    angleRight: "Højre"
  },
  overview: {
    eyebrow: "Kommerciel værdi & scenarier",
    title: "Fire indtægts- og modstandsdygtighedsmotorer i ét skab",
    subtitle: "Bygget til at sænke spidsbelastningsomkostninger, maksimere egetforbrug af solenergi på taget og beskytte kritiske belastninger med minimalt anlægsarbejde på stedet.",
    cards: [
      {
        title: "Toppustning & Lastforskydning",
        desc: "Oplader automatisk i perioder med lav tarif uden for spidsbelastning og aflader i dyre spidsbelastningsvinduer ved hjælp af indbygget AI EMS-styring."
      },
      {
        title: "Solenergi + Lagringsintegration",
        desc: "Opsuger overskydende solenergiproduktion til aftenbrug, afbøder neteksportgrænser og fremskynder projektets afkast (ROI) på tværs af europæiske C&I-steder."
      },
      {
        title: "Håndtering af spidsbelastningsgebyrer",
        desc: "Begrænser det maksimale nettræk med 125 kW nominel udgangseffekt (110% kontinuerlig / 120% 1-min. overbelastning) for at undgå dyre kapacitetsbøder fra forsyningsselskabet."
      },
      {
        title: "Nødstrømsforsyning",
        desc: "Skifter umiddelbart til off-grid VF-tilstand på helt ned til 20 ms med 100% ubalanceret belastningskapacitet for at holde væsentlige driftsspecifikationer kørende."
      }
    ]
  },
  architecture: {
    eyebrow: "Systemteknik & sikkerhed",
    title: "Integrerede delsystemer bygget til 15 års levetid",
    subtitle: "Hvert skab leveres fabriksmonteret og forhåndstestet, hvilket kombinerer termisk præcision, aktiv brandbeskyttelse og intelligent edge-to-cloud-styring.",
    items: [
      {
        tag: "Termisk præcision",
        title: "5,0 kW væskekøling & affugtning",
        desc: "Trykstøbte batteripakkehuse har integreret formstøbte væskekølingskanaler for at eliminere lækagerisiko. Fuldautomatisk køling starter ved 29°C og opvarmning ved 12°C ved hjælp af -40°C frysepunks 50% ethylenglykolkølemiddel. Indbygget affugter kører automatisk mellem 70% start og 50% stop RF.",
        points: [
          "5,0 kW køle- / 2,0 kW varmekapacitet",
          "Nominelt cirkulationsflow: 46,5 L/min ved 60 kPa",
          "IPX5 væskekøleenhed (skuffetype)",
          "Driftstemperatur omgivelse: -20°C til +50°C"
        ]
      },
      {
        tag: "Aktiv brandsikkerhed",
        title: "Aerosolslukning på pakke- og klyngeniveau",
        desc: "Dobbeltlagssikring beskytter både individuelle batterimoduler og hele skabet. Termisk aktiverede pakkeenheder udløser ved 185±10°C, mens røg- og temperaturdetektorer på klyngeniveau aktiverer aerosolslukning for hele skabet med en udladningstid på ≤15s.",
        points: [
          "Dobbelt el-termisk pakkeaktivering (≤15s udladning)",
          "Klyngebeskyttelse: 100 g/m³ aerosolkoncentration",
          "10 års effektiv levetid for brandslukning",
          "Integreret trykaflastningsventil & vandlækagesensor"
        ]
      },
      {
        tag: "Strømomformning",
        title: "125kW tovejs-PCS & HV-styredeboks",
        desc: "Understøtter trefaset firetrådet 400V AC-nettilslutning med PQ-styring til nettilkoblet optimering og VF-styring til off-grid-backup. Højspændingsboksen integrerer BCU, foropladningskredsløb, sikringer og hurtig isolation for sikker drift og vedligeholdelse.",
        points: [
          "DC-område: 615V–950V (Klynge: 728V–949V)",
          "THDi ≤3% ved fuld belastning · Effektivt faktor -1 til +1",
          "Overbelastning: 110% kontinuerlig / 120% (1 min)",
          "Smart luftkøling · ≤75 dB støj · IP20 intern"
        ]
      },
      {
        tag: "Edge + Cloud-styring",
        title: "AI EMS-controller & Cloud SCADA-platform",
        desc: "Industriel firekernet ARM-controller (Broadcom BCM2711, 4GB RAM, 16GB eMMC) forbinder BMS, PCS, Acrel ADL400 energimåler, køling og brandsikkerhed lokalt og synkroniserer med skyplatformen for fjernovervågning, TOU-optimering og O&M-alarmer.",
        points: [
          "Lokal berøringsskærm til SCADA på stedet & feilsøgning",
          "Grænseflader: 2×Ethernet, 4×RS485, 2×CAN, 8DI/8DO",
          "Indbygget 4G CAT1 (valgfri CAT4 / global)",
          "Dynamiske tarif- og lastbaserede afsendelsesstrategier"
        ]
      }
    ]
  },
  specs: {
    eyebrow: "Tekniske specifikationer",
    title: "KJ-BESS-125-261L ingeniørdata",
    subtitle: "Værdier refereret fra produktspecifikation V1.2 (29/12-2025). Certificeret i henhold til IEC62477, IEC61000, IEC62619 og UN38.3.",
    tabs: {
      system: "System",
      battery: "Batteri & Pakke",
      pcs: "PCS & AC",
      cooling: "Væskekøling",
      fire: "Brandsikkerhed"
    },
    tables: {
      system: [
        ["Model", "KJ-BESS-125-261L"],
        ["Nominel energi", "261 kWh (261,248 kWh nominel)"],
        ["Brugbar energi", "≥242 kWh"],
        ["Nominel udgangseffekt", "125 kW"],
        ["Nominel DC-lade- / afladningsstrøm", "157 A"],
        ["Arbejdsmiljøtemperatur", "-20°C ~ 50°C"],
        ["Designlevetid", "15 år"],
        ["Kabinetbeskyttelse / Antikorrosion", "IP55 / C4"],
        ["Mål (B × H × D)", "1000 × 2250 × 1350 mm"],
        ["Vægt", "≈ 2500 kg"],
        ["Brandslukningsmedium", "Aerosol (pakke- og klyngeniveau)"],
        ["Certificeringer", "IEC62477 / IEC61000 / IEC62619 / UN38.3"]
      ],
      battery: [
        ["Celletype & kapacitet", "LFP 314Ah (3,2V, 1004,8Wh)"],
        ["Cellemål / vægt", "173,7 × 207,2 × 71,7 mm · 5,6 ± 0,3 kg"],
        ["Batteripakke-konfiguration", "1P52S · 166,4V · 52,2496 kWh (trykstøbt hus)"],
        ["Pakke driftdriftsspændingsområde", "145,6V ~ 187,2V"],
        ["Pakkemål / vægt", "790 × 245,5 × 1135 mm · ≈330 kg"],
        ["Batteriklynge-konfiguration", "5 pakker (1P260S) · 260 celler i alt"],
        ["Klynge nominel spænding / område", "832V (728V ~ 949V)"],
        ["Klynge nominel effekt / vægt", "130,624 kW · ≈1650 kg"],
        ["BMS-arkitektur", "To-lags (BMU + BCU)"],
        ["HV-boks maks. spænding / strøm", "1000V / 200A (RS485 til EMS, CAN til PCS/pakke)"]
      ],
      pcs: [
        ["Nominel AC-effekt (on-grid)", "125 kW"],
        ["Overbelastningskapacitet", "110% (kontinuerlig), 120% (1 min)"],
        ["DC-spændingsområde / maks. strøm", "615V ~ 950V / 198A"],
        ["AC-tilslutning & nominel spænding", "Trefaset firetrådet, 400V (-15% ~ +10%)"],
        ["Nominel AC-strøm", "180 A"],
        ["Nettfrekvensområde", "50Hz / 60Hz ± 2,5Hz"],
        ["THDi / DC-komponent", "≤3% (fuld belastning) / ≤0.5%"],
        ["Effektfaktor", "-1 ~ +1"],
        ["Maks. omformningseffektivitet", "≥98,5%"],
        ["Skiftetid on/off-grid", "Minimum 20 ms"],
        ["Off-grid udgangsspænding / THDu", "400V ± 3% / <3% (lineær belastning)"],
        ["Ubalanceret belastningskapacitet", "100%"]
      ],
      cooling: [
        ["Køle- / varmekapacitet", "5,0 kW køling / 2,0 kW opvarmning"],
        ["Kølemiddelspecifikation", "50% ethylenglykol vandopløsning (-40°C frysepunkt)"],
        ["Kølemiddel", "R134a"],
        ["Nominelt cirkulationsflow", "46,5 L/min ved 60 kPa"],
        ["Vandudgangstemperatur", "18°C"],
        ["Kontroltærskler", "Kølestart: 29°C · Varmestart: 12°C"],
        ["Maks. strømforbrug", "3,60 kW (2,50 kW køling / 2,35 kW opvarmning)"],
        ["Selvcirkulerende pumpeeffekt", "0,25 kW"],
        ["Strømforsyning", "220~240V AC, 50/60Hz (maks. 19,2A)"],
        ["Mål / vægt (tør)", "700 × 900 × 245 mm · 75 kg (skuffetype)"],
        ["Beskyttelse / højde", "IPX5 (udendørs IP55 skab) · op til 4000m"]
      ],
      fire: [
        ["Aktivering på pakkeniveau", "Dobbelt el-termisk start (185 ± 10°C)"],
        ["Udladning / dækning på pakkeniveau", "≤15 s · 2 m³ beskyttelsesvolumen"],
        ["Enhedsvægt / størrelse på pakkeniveau", "380 ± 40 g · 155 × 104 × 16 mm"],
        ["Sensorer på klyngeniveau", "Sammensatte røg- og varmedetektorer"],
        ["Aktiveringstemperatur på klyngeniveau", "180 ± 10°C (≥700 mA DC aktiveringsstrøm)"],
        ["Forsinkelse / udladning på klyngeniveau", "≤5 s forsinkelse · ≤15 s udladningsvarighed"],
        ["Koncentration på klyngeniveau", "100 g/m³ (1,5 m³ dækning pr. enhed)"],
        ["Enhedsvægt / størrelse på klyngeniveau", "1,5 kg · Φ76 × 130 mm"],
        ["Effektiv levetid", "10 år (både pakke- og klyngenenheder)"]
      ]
    }
  },
  caseStudy: {
    eyebrow: "Bevist implementering i Europa",
    title: "Toppustning & lastforskydning for hotelbranchen — Polen",
    desc: "Et hotel i Polen stod over for høje månedlige elregninger drevet af koncentreret forbrug i spidsbelastningstimerne. Implementeringen af et KONJA 125kW / 261kWh væskekølet BESS muliggjorde automatiseret arbitrage og efterspørgselsoptimering.",
    highlights: [
      "Opladning uden for spidsbelastning lagrer automatisk billig netstrøm natten over.",
      "Afladning i spidsbelastningstimer udligner høje tariffer i dagtimerne og om aftenen.",
      "Indbygget AI EMS administrerer tidsplaner dynamisk uden manuel indgriben."
    ],
    cta: "Anmod om en lignende løsning"
  },
  inquiry: {
    eyebrow: "B2B-projektforespørgsel",
    title: "Få et skræddersyet tilbud & teknisk pakke",
    subtitle: "Del din projektkapacitet og dit målland. Vores ingeniørsalgsteam svarer direkte med datablad, leveringstid, CIF/DDP-priser og ROI-estimat.",
    directTitle: "Direkte kontakt",
    emailLabel: "E-mail til erhverv",
    whatsappLabel: "WhatsApp / Direkte",
    websiteLabel: "Officiel hjemmeside",
    commitmentTitle: "Svartilsagn",
    commitmentText: "Indledende ingeniørsvar inden for 12 arbejdstimer (man–lør, UTC+8) inkl. produktspecifikations-PDF og vejledende tilbud.",
    form: {
      company: "Virksomhedsnavn *",
      companyPlaceholder: "f.eks. SolarTech GmbH",
      country: "Land / Region *",
      countryPlaceholder: "f.eks. Tyskland, Polen, Italien",
      capacity: "Projektkapacitet *",
      capacityOptions: [
        "1 enhed (125kW / 261kWh)",
        "2–4 enheder (522 kWh – 1,04 MWh)",
        "5–10 enheder (1,3 – 2,6 MWh)",
        "Forsyning / Containeriseret (> 2,6 MWh)",
        "Forhandler / Prøveeksemplar"
      ],
      email: "Arbejdsmail *",
      emailPlaceholder: "navn@virksomhed.com",
      phone: "WhatsApp / Telefon *",
      phonePlaceholder: "+49 170 1234567",
      message: "Projektnoter (valgfrit)",
      messagePlaceholder: "Nettspænding, indendørs/udendørs placering, solcellekapacitet, ønsket leveringsdato...",
      submit: "Indsend projektforespørgsel",
      submitting: "Sender...",
      successTitle: "Forespørgsel modtaget med succes",
      successText: "Tak fordi du kontaktede KONJA POWER. Vores team vil kontakte dig snarest via e-mail eller WhatsApp.",
      errorTitle: "Indsendelse mislykkedes",
      errorText: "Tjek venligst din forbindelse eller send os en e-mail direkte på Tim@konjapower.com."
    }
  },
  footer: {
    copyright: "© 2026 KONJA POWER — Shenzhen Konja Green Power Technology Co., Ltd.",
    address: "Room 7018, Derong Bldg, Longgang Avenue, Longgang District, Shenzhen, Kina"
  }
};