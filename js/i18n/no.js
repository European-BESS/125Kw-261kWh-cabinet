window.I18N_DATA = window.I18N_DATA || {};
window.I18N_DATA.no = {
  meta: {
    title: "KONJA POWER | 125kW/261kWh Væskekjølt Nærings- og Industribatteri (BESS)",
    description: "Alt-i-ett 125kW / 261kWh væskekjølt batterilagringssystem for kommersielle og industrielle bygg, EPC og solcelleinstallatører.",
    keywords: "batterilagring 125kW 261kWh, næringsbatteri BESS, væskekjølt, effekttopp, KONJA POWER"
  },
  nav: {
    overview: "Applikasjoner",
    architecture: "Arkitektur",
    specs: "Spesifikasjoner",
    caseStudy: "Casestudie",
    inquiry: "Kontakt",
    cta: "Få et tilbud"
  },
  hero: {
    badge: "Modell KJ-BESS-125-261L · IP55 Utendørs · C4 Korrosjonsbeskyttelse",
    titleStart: "125 kW / 261 kWh Væskekjølt",
    titleHighlight: "Alt-i-ett N&I BESS-skap",
    subtitle: "Utviklet for europeiske og globale solcelleinstallatører, EPC-er samt nærings- og industrianlegg. Integrerer 5×314Ah LFP-moduler, 125 kW bidireksjonell PCS, væskekjøling, totrinns aerosol-brannslukking og AI EMS på en kompakt fotavtrykk på 1,35 m².",
    primaryCta: "Be om B2B-tilbud",
    secondaryCta: "Se tekniske spesifikasjoner",
    stats: [
      { value: "261,2 kWh", label: "Nominell energi (≥242 kWh brukbar)" },
      { value: "125 kW", label: "Nominell vekselstrømutgang" },
      { value: "≥98,5%", label: "Maks. PCS-virkningsgrad" },
      { value: "20 ms", label: "Min. på/av-nettbryter" }
    ],
    angleFront: "Foran",
    angleLeft: "Venstre",
    angleRight: "Høyre"
  },
  overview: {
    eyebrow: "Kommersiell verdi og scenarier",
    title: "Fire inntekts- og resiliensmotorer i ett skap",
    subtitle: "Bygget for å redusere effekttopper, maksimere egenforbruket av solenergi på tak og sikre kritiske laster med minimalt anleggsarbeid.",
    cards: [
      {
        title: "Toppkapning og lastforskyvning",
        desc: "Lades automatisk i timer med lav tariff og utlades i dyre tidsrom ved hjelp av innebygd AI EMS-styring."
      },
      {
        title: "Solenergi + lagring-integrasjon",
        desc: "Absorberer overflødig solenergi for bruk om kvelden, demper netteksportgrenser og akselererer prosjektets avkastning (ROI) på europeiske næringsanlegg."
      },
      {
        title: "Effekttoppstyring",
        desc: "Begrenser maksimalt uttak fra strømnettet med 125 kW nominell utgangseffekt (110 % kontinuerlig / 120 % 1-min. overbelastning) for straffegebyrer fra nettselskapet."
      },
      {
        title: "Nødstrømsforsyning",
        desc: "Bytter sømløst til off-grid VF-modus på ned mot 20 ms med 100 % ubalansert lastkapasitet for å holde kritiske operasjoner i gang."
      }
    ]
  },
  architecture: {
    eyebrow: "Systemteknikk og sikkerhet",
    title: "Integrerte delsystemer bygget for 15 års levetid",
    subtitle: "Hvert skap leveres fabrikkmontert og forhåndstestet, med en kombinasjon av termisk presisjon, aktiv brannbeskyttelse og intelligent styring fra kant til sky.",
    items: [
      {
        tag: "Termisk presisjon",
        title: "5,0 kW væskekjøling og avfukting",
        desc: "Batteripakkenes støpte aluminiumshus har integrerte væskekjølekanaler for å eliminere lekkasjerisiko. Helautomatisk kjøling starter ved 29 °C og oppvarming ved 12 °C, med -40 °C frysepunkt 50 % etylenglykolkjølevæske. Innebygd avfukter kjører automatisk mellom 70 % start- og 50 % stopp-RF.",
        points: [
          "5,0 kW kjøle- / 2,0 kW varmekapasitet",
          "Nominell sirkulasjonsstrøm: 46,5 L/min ved 60 kPa",
          "IPX5 væskekjøleenhet (skuffetype)",
          "Driftstemperatur omgivelse: -20 °C til +50 °C"
        ]
      },
      {
        tag: "Aktiv brannsikkerhet",
        title: "Pakkebasert + klyngebasert aerosolslukking",
        desc: "Totrinnsforsvar beskytter både individuelle batterimoduler og hele skapet. Termisk aktiverte pakkeenheter utløses ved 185±10 °C, mens klyngebaserte røyk- og temperaturdetektorer aktiverer aerosolslukking for hele skapet med ≤15 s utladningstid.",
        points: [
          "Dobbelt elektrisk-termisk pakkeaktivering (≤15 s utladning)",
          "Klyngebeskyttelse: 100 g/m³ aerosolonsentrasjon",
          "10 års effektiv levetid for brannslukking",
          "Integrert trykkavlastningsventil og vannlekkasjesensor"
        ]
      },
      {
        tag: "Kraftomforming",
        title: "125 kW bidireksjonell PCS og HV-kontrollboks",
        desc: "Støtter trefase fireleders 400V AC nettilkobling med PQ-styring for nett-tilknyttet optimalisering og VF-styring for off-grid-backup. Høy-spenningsboksen integrerer BCU, forhåndsladekrets, sikringer og rask isolering for sikker drift og vedlikehold.",
        points: [
          "DC-område: 615V–950V (Klynge: 728V–949V)",
          "THDi ≤3 % ved full last · Effektfaktor -1 til +1",
          "Overbelastning: 110 % kontinuerlig / 120 % (1 min)",
          "Smart luftkjøling · ≤75 dB støy · IP20 intern"
        ]
      },
      {
        tag: "Kant- + skykontroll",
        title: "AI EMS-kontroller og skybasert SCADA-plattform",
        desc: "Industriell firekjerners ARM-kontroller (Broadcom BCM2711, 4 GB RAM, 16 GB eMMC) kobler lokalt sammen BMS, PCS, Acrel ADL400 strømmåler, kjøling og brannsikkerhet, og synkroniserer med skyplattformen for fjernovervåking, TOU-optimalisering og drifts- og vedlikeholdsalerter.",
        points: [
          "Lokal berøringsskjerm for SCADA og feilsøking på stedet",
          "Grensesnitt: 2×Ethernet, 4×RS485, 2×CAN, 8DI/8DO",
          "Innebygd 4G CAT1 (valgfri CAT4 / global)",
          "Dynamiske tariffer og lastbaserte distribusjonsstrategier"
        ]
      }
    ]
  },
  specs: {
    eyebrow: "Tekniske spesifikasjoner",
    title: "KJ-BESS-125-261L Ingeniørdata",
    subtitle: "Verdier referert fra produktspesifikasjon V1.2 (29.12.2025). Sertifisert i henhold til IEC62477, IEC61000, IEC62619 og UN38.3.",
    tabs: {
      system: "System",
      battery: "Batteri og pakke",
      pcs: "PCS og AC",
      cooling: "Væskekjøling",
      fire: "Brannsikkerhet"
    },
    tables: {
      system: [
        ["Modell", "KJ-BESS-125-261L"],
        ["Nominell energi", "261 kWh (261,248 kWh nominelt)"],
        ["Brukbar energi", "≥242 kWh"],
        ["Nominell utgangseffekt", "125 kW"],
        ["Nominell DC lade-/utladningsstrøm", "157 A"],
        ["Arbeidsmiljøets temperatur", "-20 °C ~ 50 °C"],
        ["Designlevetid", "15 år"],
        ["Kapslingsbeskyttelse / Korrosjonsbeskyttelse", "IP55 / C4"],
        ["Dimensjoner (B × H × D)", "1000 × 2250 × 1350 mm"],
        ["Vekt", "≈ 2500 kg"],
        ["Brannslukkingsmedium", "Aerosol (pakke- og klyngenivå)"],
        ["Sertifiseringer", "IEC62477 / IEC61000 / IEC62619 / UN38.3"]
      ],
      battery: [
        ["Cellekjemi og kapasitet", "LFP 314Ah (3,2V, 1004,8Wh)"],
        ["Celledimensjoner / Vekt", "173,7 × 207,2 × 71,7 mm · 5,6 ± 0,3 kg"],
        ["Batteripakkekonfigurasjon", "1P52S · 166,4V · 52,2496 kWh (støpt hus)"],
        ["Pakke Driftsspenningsområde", "145,6V ~ 187,2V"],
        ["Pakkedimensjoner / Vekt", "790 × 245,5 × 1135 mm · ≈330 kg"],
        ["Batteriklyngekonfigurasjon", "5 pakker (1P260S) · 260 celler totalt"],
        ["Klynge nominell spenning / område", "832V (728V ~ 949V)"],
        ["Klynge nominell effekt / vekt", "130,624 kW · ≈1650 kg"],
        ["BMS-arkitektur", "To-lags (BMU + BCU)"],
        ["HV-boks maks. spenning / strøm", "1000V / 200A (RS485 til EMS, CAN til PCS/pakke)"]
      ],
      pcs: [
        ["Nominell AC-effekt (Netttilknyttet)", "125 kW"],
        ["Overbelastningskapasitet", "110 % (kontinuerlig), 120 % (1 min)"],
        ["DC-spenningsområde / maks. strøm", "615V ~ 950V / 198A"],
        ["AC-tilkobling og nominell spenning", "Trefase fireleders, 400V (-15 % ~ +10 %)"],
        ["Nominell AC-strøm", "180 A"],
        ["Nettfrekvensområde", "50 Hz / 60 Hz ± 2,5 Hz"],
        ["THDi / DC-komponent", "≤3 % (full last) / ≤0,5 %"],
        ["Effektfaktor", "-1 ~ +1"],
        ["Maks. omformingsvirkningsgrad", "≥98,5 %"],
        ["Omkoblingstid på/av nett", "Minimum 20 ms"],
        ["Off-grid utgangsspenning / THDu", "400V ± 3 % / <3 % (lineær last)"],
        ["Ubalansert lastkapasitet", "100 %"]
      ],
      cooling: [
        ["Kjøle- / varmekapasitet", "5,0 kW kjøling / 2,0 kW oppvarming"],
        ["Kjølevæskespesifikasjon", "50 % etylenglykol-vandig løsning (-40 °C frysepunkt)"],
        ["Kjølemiddel", "R134a"],
        ["Nominell sirkulasjonsstrøm", "46,5 L/min ved 60 kPa"],
        ["Utløpsvanntemperatur", "18 °C"],
        ["Kontrollterskler", "Kjølestart: 29 °C · Varmestart: 12 °C"],
        ["Maks. strømforbruk", "3,60 kW (2,50 kW kjøling / 2,35 kW oppvarming)"],
        ["Selvsirkulasjonspumpeeffekt", "0,25 kW"],
        ["Strømforsyning", "220~240V AC, 50/60Hz (maks. 19,2A)"],
        ["Dimensjoner / Vekt (tørr)", "700 × 900 × 245 mm · 75 kg (skuffetype)"],
        ["Beskyttelse / Høyde", "IPX5 (utendørs IP55-skap) · opptil 4000m"]
      ],
      fire: [
        ["Aktivering på pakkenivå", "Dobbelt elektrisk-termisk start (185 ± 10 °C)"],
        ["Utladning / dekning på pakkenivå", "≤15 s · 2 m³ beskyttelsesvolum"],
        ["Enhetsvekt / størrelse på pakkenivå", "380 ± 40 g · 155 × 104 × 16 mm"],
        ["Sensorer på klynjenivå", "Sammensatte røyk- og varmedetektorer"],
        ["Aktiveringstemperatur på klynjenivå", "180 ± 10 °C (≥700 mA DC aktiveringsstrøm)"],
        ["Forsinkelse / utladning på klynjenivå", "≤5 s forsinkelse · ≤15 s utladningsvarighet"],
        ["Konsentrasjon på klynjenivå", "100 g/m³ (1,5 m³ dekning per enhet)"],
        ["Enhetsvekt / størrelse på klynjenivå", "1,5 kg · Φ76 × 130 mm"],
        ["Effektiv levetid", "10 år (både pakke- og klyngeenheter)"]
      ]
    }
  },
  caseStudy: {
    eyebrow: "Bevist utrulling i Europa",
    title: "Toppkapning og lastforskyvning for hotell — Polen",
    desc: "Et hotell i Polen opplevde høye månedlige strømregninger drevet av konsentrert strømforbruk i timer med høy tariff. Installering av et væskekjølt KONJA 125 kW / 261 kWh BESS muliggjorde automatisert arbitrasje og etterspørselsoptimalisering.",
    highlights: [
      "Lading i perioder med lav belastning lagrer automatisk rimelig strøm fra nettet over natten.",
      "Utladning i rushtiden motvirker høye tariffer på dagtid og i kveldstimene med høy aktivitet.",
      "Innebygd AI EMS håndterer tidsplaner dynamisk uten manuelt inngrep."
    ],
    cta: "Be om en lignende løsning"
  },
  inquiry: {
    eyebrow: "B2B-prosjektforespørsel",
    title: "Få et skreddersydd tilbud og teknisk pakke",
    subtitle: "Del prosjektkapasitet og målland med oss. Vårt ingeniør- og salgsteam svarer direkte med datablad, leveringstid, CIF/DDP-priser og ROI-estimat.",
    directTitle: "Direkte kontakt",
    emailLabel: "Bedrifts-e-post",
    whatsappLabel: "WhatsApp / Direkte",
    websiteLabel: "Offisiell nettside",
    commitmentTitle: "Svarforpliktelse",
    commitmentText: "Første tekniske svar innen 12 virkestimer (man–lør, UTC+8), inkludert produktspesifikasjon i PDF-format og veiledende tilbud.",
    form: {
      company: "Firmanavn *",
      companyPlaceholder: "f.eks. SolarTech GmbH",
      country: "Land / Region *",
      countryPlaceholder: "f.eks. Tyskland, Polen, Italia",
      capacity: "Prosjektkapasitet *",
      capacityOptions: [
        "1 enhet (125 kW / 261 kWh)",
        "2–4 enheter (522 kWh – 1,04 MWh)",
        "5–10 enheter (1,3 – 2,6 MWh)",
        "Forsyningsverk / Containerisert (> 2,6 MWh)",
        "Distributør / Prøveeksemplar"
      ],
      email: "Arbeids-e-post *",
      emailPlaceholder: "navn@firma.no",
      phone: "WhatsApp / Telefon *",
      phonePlaceholder: "+47 123 45 678",
      message: "Prosjektnotater (Valgfritt)",
      messagePlaceholder: "Nettspenning, innendørs/utendørs anlegg, solcellekapasitet, ønsket leveringsdato...",
      submit: "Send prosjektforespørsel",
      submitting: "Sender...",
      successTitle: "Forespørsel mottatt",
      successText: "Takk for at du kontaktet KONJA POWER. Vårt team vil kontakte deg snart via e-post eller WhatsApp.",
      errorTitle: "Innsending feilet",
      errorText: "Vennligst sjekk tilkoblingen din eller send en e-post direkte til Tim@konjapower.com."
    }
  },
  footer: {
    copyright: "© 2026 KONJA POWER — Shenzhen Konja Green Power Technology Co., Ltd.",
    address: "Room 7018, Derong Bldg, Longgang Avenue, Longgang District, Shenzhen, Kina"
  }
};