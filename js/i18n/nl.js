window.I18N_DATA = window.I18N_DATA || {};
window.I18N_DATA.nl = {
  meta: {
    title: "KONJA POWER | 125kW/261kWh Vloeistofgekoelde Zakelijke Batterijopslag (BESS)",
    description: "All-in-one 125kW / 261kWh vloeistofgekoelde zakelijke en industriële batterijopslag voor zonne-installateurs, EPC's en bedrijven in Europa. IP55, AI EMS.",
    keywords: "batterijopslag 125kW 261kWh, zakelijke energieopslag, vloeistofgekoeld BESS, peak shaving, zonne-energie opslag, KONJA POWER"
  },
  nav: {
    overview: "Toepassingen",
    architecture: "Architectuur",
    specs: "Specificaties",
    caseStudy: "Casestudy",
    inquiry: "Contact",
    cta: "Vraag een offerte aan"
  },
  hero: {
    badge: "Model KJ-BESS-125-261L · IP55 Buiten · C4 Anti-corrosie",
    titleStart: "125kW / 261kWh Vloeistofgekoeld",
    titleHighlight: "Alles-in-één C&I BESS-kast",
    subtitle: "Ontworpen voor Europese en wereldwijde zonne-installateurs, EPC's en commerciële en industriële faciliteiten. Integreert 5×314Ah LFP-modules, 125kW bidirectionele PCS, vloeistofkoeling, dubbelniveaus aërosol-brandblussysteem en AI EMS in een compacte footprint van 1,35 m².",
    primaryCta: "Vraag B2B-offerte aan",
    secondaryCta: "Bekijk technische specificaties",
    stats: [
      { value: "261,2 kWh", label: "Nominale energie (≥242 kWh bruikbaar)" },
      { value: "125 kW", label: "Nominaal AC-uitgangsvermogen" },
      { value: "≥98,5%", label: "Max. PCS-rendement" },
      { value: "20 ms", label: "Min. omschakeling on/off-grid" }
    ],
    angleFront: "Voorkant",
    angleLeft: "Links",
    angleRight: "Rechts"
  },
  overview: {
    eyebrow: "Commerciële waarde en scenario's",
    title: "Vier omzet- en veerkrachtmotoren in één kast",
    subtitle: "Gebouwd om piekbelastingkosten te verlagen, zelfconsumptie van PV op het dak te maximaliseren en kritieke belastingen te beschermen met minimaal grondwerk ter plaatse.",
    cards: [
      {
        title: "Piekreductie en load shifting",
        desc: "Laad automatisch op tijdens daluren met lage tarieven en ontlaadt tijdens dure piekuren met behulp van ingebouwde AI EMS-planning."
      },
      {
        title: "PV + Opslagintegratie",
        desc: "Absorbeert overtollige zonne-energie voor avondgebruik, beperkt netexportlimieten en versemt de ROI van projecten op Europese C&I-locaties."
      },
      {
        title: "Beheer van piekbelasting",
        desc: "Begrenst de maximale netafname met een nominaal vermogen van 125 kW (110% continu / 120% 1-minuut overbelasting) om kostbare capaciteitsboetes van netbeheerders te voorkomen."
      },
      {
        title: "Noodstroomvoorziening",
        desc: "Schakelt naadloos over naar de off-grid VF-modus in slechts 20 ms met 100% onbalansbelastingscapaciteit om essentiële activiteiten draaiende te houden."
      }
    ]
  },
  architecture: {
    eyebrow: "Systeemengineering en veiligheid",
    title: "Geïntegreerde subsystemen gebouwd voor een levensduur van 15 jaar",
    subtitle: "Elke kast wordt in de fabriek geassembleerd en vooraf getest geleverd, en combineert thermische precisie, actieve brandbeveiliging en intelligent edge-to-cloud beheer.",
    items: [
      {
        tag: "Thermische precisie",
        title: "5,0 kW Vloeistofkoeling en ontvochtiging",
        desc: "Accupakketbehuizingen van spuitgietaluminium zijn voorzien van geïntegreerd gegoten vloeistofkoelkanalen om lekrisico's te elimineren. Volautomatische koeling start bij 29°C en verwarming bij 12°C, met gebruik van 50% ethyleenglycolkoelvloeistof met een vriespunt van -40°C. De ingebouwde ontvochtiger werkt automatisch tussen 70% start- en 50% stop-LV.",
        points: [
          "5,0 kW koel- / 2,0 kW verwarmingscapaciteit",
          "Nominale circulerende stroom: 46,5 L/min @ 60 kPa",
          "IPX5 vloeistofkoeleenheid (lade-type)",
          "Bedrijfsomgeving: -20°C tot +50°C"
        ]
      },
      {
        tag: "Actieve brandveiligheid",
        title: "Aërosolblussing op pack- en clusterniveau",
        desc: "Dubbellaagse verdediging beschermt zowel individuele batterijmodules als de volledige kast. Thermisch geactiveerde pack-eenheden reageren bij 185±10°C, terwijl rook- en temperatuursensoren op clusterniveau de aërosolblussing van de hele kast activeren met een uittreedtijd van ≤15s.",
        points: [
          "Dubbele elektrische-thermische pack-activering (≤15s uittreding)",
          "Clusterbescherming: 100 g/m³ aërosolconcentratie",
          "10 jaar effectieve levensduur van brandblussing",
          "Geïntegreerd overdrukventiel en waterleksensor"
        ]
      },
      {
        tag: "Vermogensomzetting",
        title: "125kW Bidirectionele PCS en HV-besturingskast",
        desc: "Ondersteunt driefasige netaansluiting met vier draden 400V AC met PQ-regeling voor netgekoppelde optimalisatie en VF-regeling voor off-grid back-up. Hoogspanningskast integreert BCU, voorlaadcircuit, zekeringen en snelle scheiding voor veilig gebruik en onderhoud.",
        points: [
          "DC-bereik: 615V–950V (Cluster: 728V–949V)",
          "THDi ≤3% bij volle belasting · Arbeidsfactor -1 tot +1",
          "Overbelasting: 110% continu / 120% (1 min)",
          "Slimme luchtkoeling · ≤75 dB geluid · IP20 intern"
        ]
      },
      {
        tag: "Edge + Cloud-besturing",
        title: "AI EMS-controller en Cloud SCADA-platform",
        desc: "Industriële quad-core ARM-controller (Broadcom BCM2711, 4GB RAM, 16GB eMMC) verbindt BMS, PCS, Acrel ADL400 energiemeter, koeling en brandbeveiliging lokaal en synchroniseert met het cloudplatform voor bewaking op afstand, TOU-optimalisatie en O&M-meldingen.",
        points: [
          "Lokaal touchscreen voor SCADA en foutopsporing ter plaatse",
          "Interfaces: 2×Ethernet, 4×RS485, 2×CAN, 8DI/8DO",
          "Ingebouwde 4G CAT1 (optioneel CAT4 / wereldwijd)",
          "Dynamische tarief- en belastinggerichte aansturingsstrategieën"
        ]
      }
    ]
  },
  specs: {
    eyebrow: "Technische specificaties",
    title: "KJ-BESS-125-261L Technische gegevens",
    subtitle: "Waarden ontleend aan productspecificatie V1.2 (29-12-2025). Gecertificeerd volgens IEC62477, IEC61000, IEC62619 en UN38.3.",
    tabs: {
      system: "Systeem",
      battery: "Batterij & Pack",
      pcs: "PCS & AC",
      cooling: "Vloeistofkoeling",
      fire: "Brandveiligheid"
    },
    tables: {
      system: [
        ["Model", "KJ-BESS-125-261L"],
        ["Nominale energie", "261 kWh (261,248 kWh nominaal)"],
        ["Bruikbare energie", "≥242 kWh"],
        ["Nominaal uitgangsvermogen", "125 kW"],
        ["Nominale DC laad- / ontlaadstroom", "157 A"],
        ["Bedrijfstemperatuur omgeving", "-20°C ~ 50°C"],
        ["Ontwerpduur", "15 jaar"],
        ["Behuizingsbescherming / Anti-corrosie", "IP55 / C4"],
        ["Afmetingen (B × H × D)", "1000 × 2250 × 1350 mm"],
        ["Gewicht", "≈ 2500 kg"],
        ["Blusmedium", "Aërosol (pack- en clusterniveau)"],
        ["Certificeringen", "IEC62477 / IEC61000 / IEC62619 / UN38.3"]
      ],
      battery: [
        ["Celchemie en capaciteit", "LFP 314Ah (3,2V, 1004,8Wh)"],
        ["Celafmetingen / Gewicht", "173,7 × 207,2 × 71,7 mm · 5,6 ± 0,3 kg"],
        ["Accupakketconfiguratie", "1P52S · 166,4V · 52,2496 kWh (spuitgietbehuizing)"],
        ["Bedrijfsspanningsbereik pack", "145,6V ~ 187,2V"],
        ["Afmetingen / Gewicht pack", "790 × 245,5 × 1135 mm · ≈330 kg"],
        ["Batterijclusterconfiguratie", "5 packs (1P260S) · 260 cellen totaal"],
        ["Nominale spanning / bereik cluster", "832V (728V ~ 949V)"],
        ["Nominaal vermogen / gewicht cluster", "130,624 kW · ≈1650 kg"],
        ["BMS-architectuur", "Twee laags (BMU + BCU)"],
        ["Max. spanning / stroom HV-kast", "1000V / 200A (RS485 naar EMS, CAN naar PCS/Pack)"]
      ],
      pcs: [
        ["Nominaal AC-vermogen (on-grid)", "125 kW"],
        ["Overbelastingscapaciteit", "110% (continu), 120% (1 min)"],
        ["DC-spanningsbereik / max. stroom", "615V ~ 950V / 198A"],
        ["AC-aansluiting en nominale spanning", "Driefasig vierdraads, 400V (-15% ~ +10%)"],
        ["Nominale AC-stroom", "180 A"],
        ["Netfrequentiebereik", "50Hz / 60Hz ± 2,5Hz"],
        ["THDi / DC-component", "≤3% (volle belasting) / ≤0,5%"],
        ["Arbeidsfactor", "-1 ~ +1"],
        ["Max. conversierendement", "≥98,5%"],
        ["Omschakeltijd on/off-grid", "Minimaal 20 ms"],
        ["Off-grid uitgangsspanning / THDu", "400V ± 3% / <3% (lineaire belasting)"],
        ["Onbalansbelastingscapaciteit", "100%"]
      ],
      cooling: [
        ["Koel- / verwarmingscapaciteit", "5,0 kW koeling / 2,0 kW verwarming"],
        ["Koelvloeistofspecificatie", "50% waterige oplossing van ethyleenglycol (-40°C vriespunt)"],
        ["Koudemiddel", "R134a"],
        ["Nominale circulerende stroom", "46,5 L/min @ 60 kPa"],
        ["Watertemperatuur uitlaat", "18°C"],
        ["Besturingsdrempels", "Start koeling: 29°C · Start verwarming: 12°C"],
        ["Max. stroomverbruik", "3,60 kW (2,50 kW koeling / 2,35 kW verwarming)"],
        ["Vermogen zelfcirculerende pomp", "0,25 kW"],
        ["Voeding", "220~240V AC, 50/60Hz (max. 19,2A)"],
        ["Afmetingen / Gewicht (droog)", "700 × 900 × 245 mm · 75 kg (lade-type)"],
        ["Bescherming / Hoogte", "IPX5 (buiten IP55-kast) · tot 4000m"]
      ],
      fire: [
        ["Activering op pack-niveau", "Dubbele elektrische-thermische start (185 ± 10°C)"],
        ["Uittreding / dekking op pack-niveau", "≤15 s · 2 m³ beschermingsvolume"],
        ["Eenheidsgewicht / afmeting op pack-niveau", "380 ± 40 g · 155 × 104 × 16 mm"],
        ["Sensoren op clusterniveau", "Composiet rook- en hittedetectoren"],
        ["Activeringstemperatuur clusterniveau", "180 ± 10°C (≥700 mA DC activeringstroom)"],
        ["Vertraging / uittreding clusterniveau", "≤5 s vertraging · ≤15 s uittredingsduur"],
        ["Concentratie clusterniveau", "100 g/m³ (1,5 m³ dekking per eenheid)"],
        ["Eenheidsgewicht / afmeting clusterniveau", "1,5 kg · Φ76 × 130 mm"],
        ["Effectieve levensduur", "10 jaar (zowel pack- als clustereenheden)"]
      ]
    }
  },
  caseStudy: {
    eyebrow: "Bewezen implementatie in Europa",
    title: "Piekreductie en load shifting voor hotels — Polen",
    desc: "Een hotel in Polen werd geconfronteerd met hoge maandelijkse stroomrekeningen als gevolg van geconcentreerde vraag tijdens piekuren. De inzet van een KONJA 125kW / 261kWh vloeistofgekoelde BESS maakte geautomatiseerde arbitrage en vraagoptimalisatie mogelijk.",
    highlights: [
      "Opladen tijdens daluren slaat 's nachts automatisch goedkope netstroom op.",
      "Ontladen tijdens piekuren compenseert hoge tarieven overdag en tijdens drukke avonduren.",
      "Ingebouwde AI EMS beheert schema's dynamisch zonder handmatige tussenkomst."
    ],
    cta: "Vraag een vergelijkbare oplossing aan"
  },
  inquiry: {
    eyebrow: "B2B-projectaanvraag",
    title: "Ontvang een offerte op maat en een technisch pakket",
    subtitle: "Deel uw projectcapaciteit en doelland. Ons engineering-verkoopteam reageert direct met een datasheet, levertijd, CIF/DDP-prijzen en ROI-schatting.",
    directTitle: "Direct contact",
    emailLabel: "Zakelijk e-mailadres",
    whatsappLabel: "WhatsApp / Direct",
    websiteLabel: "Officiële website",
    commitmentTitle: "Reactietoezegging",
    commitmentText: "Eerste technische reactie binnen 12 werkuren (ma–za, UTC+8), inclusief productspecificatie-pdf en indicatieve offerte.",
    form: {
      company: "Bedrijfsnaam *",
      companyPlaceholder: "bijv. SolarTech GmbH",
      country: "Land / Regio *",
      countryPlaceholder: "bijv. Duitsland, Polen, Italië",
      capacity: "Projectcapaciteit *",
      capacityOptions: [
        "1 eenheid (125kW / 261kWh)",
        "2–4 eenheden (522 kWh – 1,04 MWh)",
        "5–10 eenheden (1,3 – 2,6 MWh)",
        "Utility / Containerized (> 2,6 MWh)",
        "Distributeur / Testmonster"
      ],
      email: "E-mailadres (werk) *",
      emailPlaceholder: "naam@bedrijf.com",
      phone: "WhatsApp / Telefoon *",
      phonePlaceholder: "+49 170 1234567",
      message: "Projectopmerkingen (optioneel)",
      messagePlaceholder: "Netspanning, locatie binnen/buiten, PV-capaciteit, doellandingsdatum...",
      submit: "Projectaanvraag indienen",
      submitting: "Verzenden...",
      successTitle: "Aanvraag succesvol ontvangen",
      successText: "Bedankt dat u contact heeft opgenomen met KONJA POWER. Ons team neemt spoedig contact met u op via e-mail of WhatsApp.",
      errorTitle: "Verzenden mislukt",
      errorText: "Controleer uw verbinding of stuur een e-mail naar Tim@konjapower.com."
    }
  },
  footer: {
    copyright: "© 2026 KONJA POWER — Shenzhen Konja Green Power Technology Co., Ltd.",
    address: "Room 7018, Derong Bldg, Longgang Avenue, Longgang District, Shenzhen, China"
  }
};