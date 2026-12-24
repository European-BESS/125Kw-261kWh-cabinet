window.I18N_DATA = window.I18N_DATA || {};
window.I18N_DATA.ro = {
  meta: {
    title: "KONJA POWER | Sistem Stocare Energie C&I 125kW/261kWh Răcit cu Lichid",
    description: "Dulap de stocare energie all-in-one 125kW / 261kWh răcit cu lichid pentru instalatori fotovoltaici, EPC și companii din Europa. IP55, stingere cu aerosoli, AI EMS.",
    keywords: "stocare energie 125kW 261kWh, BESS comercial industrial, răcire cu lichid, reducere vârf de sarcină, KONJA POWER"
  },
  nav: {
    overview: "Aplicații",
    architecture: "Arhitectură",
    specs: "Specificații",
    caseStudy: "Studiu de Caz",
    inquiry: "Contact",
    cta: "Obțineți o Ofertă"
  },
  hero: {
    badge: "Modelul KJ-BESS-125-261L · Exterior IP55 · Protecție Anticorozivă C4",
    titleStart: "Sistem Răcit cu Lichid de 125kW / 261kWh",
    titleHighlight: "Dulap BESS C&I All-in-One",
    subtitle: "Proiectat pentru instalatorii solari, EPC-uri și facilități comerciale și industriale din Europa și la nivel global. Integrează 5 module LFP de 314Ah, PCS bidirecțional de 125kW, răcire cu lichid, stingere a incendiilor cu aerosoli pe două niveluri și sistem EMS bazat pe inteligență artificială, într-o amprentă compactă de 1,35 m².",
    primaryCta: "Solicită Ofertă B2B",
    secondaryCta: "Vezi Specificațiile Tehnice",
    stats: [
      { value: "261.2 kWh", label: "Energie Nominală (≥242 kWh Utilizabilă)" },
      { value: "125 kW", label: "Putere Nominală de Ieșire CA" },
      { value: "≥98,5%", label: "Eficiență Maximă PCS" },
      { value: "20 ms", label: "Comutare Minimă On/Off-Grid" }
    ],
    angleFront: "Față",
    angleLeft: "Stânga",
    angleRight: "Dreapta"
  },
  overview: {
    eyebrow: "Valoare Comercială și Scenarii",
    title: "Patru Motoare de Venituri și Reziliență într-Un Singur Dulap",
    subtitle: "Construit pentru a reduce costurile de vârf de sarcină, a maximiza autoconsumul photovoltaic pe acoperiș și a proteja sarcinile critice cu lucrări civile minime pe șantier.",
    cards: [
      {
        title: "Nivelarea Vârfurilor și Transferul de Sarcină",
        desc: "Se încarcă automat în orele de afara-vârfului cu tarif redus și se descarcă în intervalele de vârf costisitoare, utilizând programarea EMS integrată cu AI."
      },
      {
        title: "Integrare PV + Stocare",
        desc: "Absorbe surplusul de generație solară pentru utilizarea pe timp de seară, atenuând limitele de export în rețea și accelerând randamentul investiției (ROI) în site-urile C&I europene."
      },
      {
        title: "Managementul Taxelor de Cerere (Demand Charge)",
        desc: "Limitează consumul maxim din rețea cu o putere nominală de 125kW (suprasarcină de 110% continuu / 120% timp de 1 min) pentru a evita penalizările costisitoare de capacitate ale distribuitorului de utilități."
      },
      {
        title: "Alimentare de Rezervă în Urgență",
        desc: "Comută fără întreruperi în modul off-grid VF în doar 20 ms, având o capacitate de sarcină neechilibrată de 100%, pentru menținerea în funcțiune a operațiunilor esențiale."
      }
    ]
  },
  architecture: {
    eyebrow: "Ingineria Sistemului și Siguranță",
    title: "Subsisteme Integrate Construite pentru O Durată de Viață de 15 Ani",
    subtitle: "Fiecare dulap este livrat asamblat din fabrică și pretestat, combinând precizia termică, protecția activă împotriva incendiilor și managementul inteligent de la periferie la cloud (edge-to-cloud).",
    items: [
      {
        tag: "Precizie Termică",
        title: "Răcire cu Lichid de 5,0 kW și Dezumidificare",
        desc: "Carcasele pachetelor de baterii turnate sub presiune dispun de canale de răcire cu lichid turnate integral pentru a elimina riscul de scurgeri. Răcirea complet automată pornește la 29°C, iar încălzirea la 12°C, utilizând un agent de răcire cu 50% etilenglicol și punct de îngheț la -40°C. Dezumidificatorul încorporat funcționează automat între 70% pornire și 50% oprire HR.",
        points: [
          "Capacitate de răcire 5,0 kW / încălzire 2,0 kW",
          "Debit de circulator nominal: 46,5 L/min la 60 kPa",
          "Unitate de răcire cu lichid IPX5 (tip sertar)",
          "Temperatură ambientală de operare: -20°C până la +50°C"
        ]
      },
      {
        tag: "Siguranță Activă la Incendiu",
        title: "Stingere cu Aerosoli la Nivel de Pachet + Nivel de Cluster",
        desc: "Sistemul de apărare în două straturi protejează atât modulele individuale de baterii, cât și întregul dulap. Unitățile de pachet activate termic se declanșează la 185±10°C, în timp ce detectoarele de fum și temperatură la nivel de cluster activează stingerea cu aerosoli pentru întregul dulap cu un timp de descărcare ≤15s.",
        points: [
          "Activare duală electric-termică a pachetului (descărcare ≤15s)",
          "Protecție cluster: concentrație de aerosoli 100 g/m³",
          "Durată de viață efectivă de 10 ani pentru stingerea incendiilor",
          "Supapă de limitare a presiunii integrată și senzor de scurgeri de apă"
        ]
      },
      {
        tag: "Conversia Energiei",
        title: "PCS Bidirecțional de 125kW și Cutie de Control HV",
        desc: "Suportă conexiune la rețea CA trifazată cu patru fire la 400V cu control PQ pentru optimizarea conectată la rețea și control VF pentru rezerva off-grid. Cutia de înaltă tensiune integrează BCU, circuitul de preîncărcare, siguranțele și izolarea rapidă pentru operare și mentenanță în siguranță.",
        points: [
          "Interval CC: 615V–950V (Cluster: 728V–949V)",
          "THDi ≤3% la sarcină maximă · Factor de putere de la -1 la +1",
          "Suprasarcină: 110% continuu / 120% (1 min)",
          "Răcire inteligentă cu aer · Zgomot ≤75 dB · Interior IP20"
        ]
      },
      {
        tag: "Control Periferic + Cloud",
        title: "Controler EMS cu Inteligență Artificială și Platformă SCADA în Cloud",
        desc: "Controlerul industrial ARM quad-core (Broadcom BCM2711, 4GB RAM, 16GB eMMC) conectează BMS-ul, PCS-ul, contorul de energie Acrel ADL400, sistemul de răcire și siguranța la incendiu la nivel local și se sincronizează cu platforma cloud pentru monitorizare la distanță, optimizare TOU (tarif în funcție de momentul utilizării) și alerte de operare și mentenanță.",
        points: [
          "Ecran tactil local pentru SCADA și depanare la fața locului",
          "Interfețe: 2×Ethernet, 4×RS485, 2×CAN, 8DI/8DO",
          "4G CAT1 încorporat (CAT4 opțional / global)",
          "Strategii de dispecerizată dinamice bazate pe tarife și sarcină"
        ]
      }
    ]
  },
  specs: {
    eyebrow: "Specificații Tehnice",
    title: "Date Tehnice KJ-BESS-125-261L",
    subtitle: "Valori preluate din Specificația Produsului V1.2 (29.12.2025). Certificat conform IEC62477, IEC61000, IEC62619 și UN38.3.",
    tabs: {
      system: "Sistem",
      battery: "Baterie și Pachet",
      pcs: "PCS și CA",
      cooling: "Răcire cu Lichid",
      fire: "Siguranță la Incendiu"
    },
    tables: {
      system: [
        ["Model", "KJ-BESS-125-261L"],
        ["Energie Nominală", "261 kWh (261,248 kWh nominal)"],
        ["Energie Utilizabilă", "≥242 kWh"],
        ["Putere Nominală de Ieșire", "125 kW"],
        ["Curent Nominal de Încărcare / Descărcare CC", "157 A"],
        ["Temperatura Mediului de Lucru", "-20°C ~ 50°C"],
        ["Durata de Proiectare", "15 ani"],
        ["Protecție Carcasă / Anti-coroziune", "IP55 / C4"],
        ["Dimensiuni (l × H × A)", "1000 × 2250 × 1350 mm"],
        ["Greutate", "≈ 2500 kg"],
        ["Mediu de Stingere a Incendiilor", "Aerosol (Nivel de pachet + cluster)"],
        ["Certificări", "IEC62477 / IEC61000 / IEC62619 / UN38.3"]
      ],
      battery: [
        ["Chimie și Capacitate Celulă", "LFP 314Ah (3,2V, 1004,8Wh)"],
        ["Dimensiuni / Greutate Celulă", "173,7 × 207,2 × 71,7 mm · 5,6 ± 0,3 kg"],
        ["Configurație Pachet de Baterii", "1P52S · 166,4V · 52,2496 kWh (carcasă turnată sub presiune)"],
        ["Interval de Tensiune de Operare a Pachetului", "145,6V ~ 187,2V"],
        ["Dimensiuni / Greutate Pachet", "790 × 245,5 × 1135 mm · ≈330 kg"],
        ["Configurație Cluster de Baterii", "5 Pachete (1P260S) · 260 Celule în total"],
        ["Tensiune Nominală / Interval Cluster", "832V (728V ~ 949V)"],
        ["Putere Nominală / Greutate Cluster", "130,624 kW · ≈1650 kg"],
        ["Arhitectură BMS", "Pe două niveluri (BMU + BCU)"],
        ["Tensiune / Curent Max. Cutie HV", "1000V / 200A (RS485 către EMS, CAN către PCS/Pachet)"]
      ],
      pcs: [
        ["Putere CA Nominală (Conectat la Rețea)", "125 kW"],
        ["Capacitate de Suprasarcină", "110% (continuu), 120% (1 min)"],
        ["Interval de Tensiune CC / Curent Max.", "615V ~ 950V / 198A"],
        ["Conexiune CA și Tensiune Nominală", "Trifazat cu patru fire, 400V (-15% ~ +10%)"],
        ["Curent CA Nominal", "180 A"],
        ["Interval de Frecvență a Rețelei", "50Hz / 60Hz ± 2,5Hz"],
        ["THDi / Componentă CC", "≤3% (sarcină completă) / ≤0,5%"],
        ["Factor de Putere", "-1 ~ +1"],
        ["Eficiență Maximă de Conversie", "≥98,5%"],
        ["Timp de Comutare On/Off-Grid", "Minim 20 ms"],
        ["Tensiune de Ieșire Off-Grid / THDu", "400V ± 3% / <3% (sarcină liniară)"],
        ["Capacitate de Sarcină Neechilibrată", "100%"]
      ],
      cooling: [
        ["Capacitate de Răcire / Încălzire", "Răcire 5,0 kW / Încălzire 2,0 kW"],
        ["Specificație Agent Termic", "Soluție apoasă cu 50% etilenglicol (punct de îngheț -40°C)"],
        ["Agent Frigorific", "R134a"],
        ["Debit Circulator Nominal", "46,5 L/min la 60 kPa"],
        ["Temperatura apei la ieșire", "18°C"],
        ["Praguri de Control", "Pornire răcire: 29°C · Pornire încălzire: 12°C"],
        ["Consum Maxim de Energie", "3,60 kW (2,50 kW răcire / 2,35 kW încălzire)"],
        ["Putere Pompă de Auto-circulație", "0,25 kW"],
        ["Alimentare Electrică", "220~240V CA, 50/60Hz (max 19,2A)"],
        ["Dimensiuni / Greutate (uscat)", "700 × 900 × 245 mm · 75 kg (tip sertar)"],
        ["Protecție / Altitudine", "IPX5 (dulap de exterior IP55) · până la 4000m"]
      ],
      fire: [
        ["Activare la Nivel de Pachet", "Pornire duală electric-termică (185 ± 10°C)"],
        ["Descărcare / Acoperire la Nivel de Pachet", "≤15 s · volum de protecție 2 m³"],
        ["Greutate / Dimensiune Unitate la Nivel de Pachet", "380 ± 40 g · 155 × 104 × 16 mm"],
        ["Senzori la Nivel de Cluster", "Detectoare compozite de fum și căldură"],
        ["Temp. de Activare la Nivel de Cluster", "180 ± 10°C (curent de activare CC ≥700 mA)"],
        ["Întârziere / Descărcare la Nivel de Cluster", "Întârziere ≤5 s · durată de descărcare ≤15 s"],
        ["Concentrație la Nivel de Cluster", "100 g/m³ (acoperire 1,5 m³ per unitate)"],
        ["Greutate / Dimensiune Unitate la Nivel de Cluster", "1,5 kg · Φ76 × 130 mm"],
        ["Durată de Viață Efectivă", "10 ani (atât pentru unitățile de pachet, cât și de cluster)"]
      ]
    }
  },
  caseStudy: {
    eyebrow: "Implementare Dovedită în Europa",
    title: "Nivelarea Vârfurilor și Transferul de Sarcină în Industria Hotelieră — Polonia",
    desc: "Un hotel din Polonia se confrunta cu facturi lunare mari la electricitate generate de cererea concentrată în orele cu tarif de vârf. Implementarea unui sistem BESS KONJA de 125kW / 261kWh răcit cu lichid a făcut posibil arbitrajul automat și optimizarea cererii.",
    highlights: [
      "Încărcarea în afara vârfului stochează automat energia electrică ieftină din rețea peste noapte.",
      "Descărcarea în orele de vârf compensează tarifele ridicate în timpul zilei și al vârfurilor de ocupare din seară.",
      "Sistemul EMS cu AI încorporat gestionează programele în mod dinamic, fără nicio intervenție manuală."
    ],
    cta: "Solicită o Soluție Similară"
  },
  inquiry: {
    eyebrow: "Solicitare Proiect B2B",
    title: "Obțineți o Ofertă Personalizată și un Pachet Tehnic",
    subtitle: "Împărtășiți-ne capacitatea proiectului și țara de destinație. Echipa noastră de vânzări tehnice va răspunde direct cu fișa tehnică, termenul de livrare, prețul CIF/DDP și estimarea ROI.",
    directTitle: "Contact Direct",
    emailLabel: "E-mail de Afaceri",
    whatsappLabel: "WhatsApp / Direct",
    websiteLabel: "Site Oficial",
    commitmentTitle: "Angajament de Răspuns",
    commitmentText: "Răspuns tehnic inițial în termen de 12 ore lucrătoare (Luni–Sâmbătă, UTC+8), incluzând fișa PDF a produsului și o ofertă orientativă.",
    form: {
      company: "Nume Companie *",
      companyPlaceholder: "de ex., SolarTech GmbH",
      country: "Țară / Regiune *",
      countryPlaceholder: "de ex., Germania, Polonia, Italia",
      capacity: "Capacitatea Proiectului *",
      capacityOptions: [
        "1 unitate (125kW / 261kWh)",
        "2–4 unități (522 kWh – 1,04 MWh)",
        "5–10 unități (1,3 – 2,6 MWh)",
        "Utilitate / Containerizat (> 2,6 MWh)",
        "Distribuitor / Eșantion de Test"
      ],
      email: "E-mail de Serviciu *",
      emailPlaceholder: "nume@companie.com",
      phone: "WhatsApp / Telefon *",
      phonePlaceholder: "+49 170 1234567",
      message: "Note Proiect (Opțional)",
      messagePlaceholder: "Tensiunea rețelei, amplasament interior/exterior, capacitate PV, data țintă de livrare...",
      submit: "Trimite Solicitarea de Proiect",
      submitting: "Se trimite...",
      successTitle: "Solicitare Primită cu Succes",
      successText: "Vă mulțumim că ați contactat KONJA POWER. Echipa noastră vă va contacta în scurt timp prin e-mail sau WhatsApp.",
      errorTitle: "Trimiterea a eșuat",
      errorText: "Vă rugăm să verificați conexiunea sau să ne trimiteți un e-mail direct la Tim@konjapower.com."
    }
  },
  footer: {
    copyright: "© 2026 KONJA POWER — Shenzhen Konja Green Power Technology Co., Ltd.",
    address: "Room 7018, Derong Bldg, Longgang Avenue, Longgang District, Shenzhen, China"
  }
};