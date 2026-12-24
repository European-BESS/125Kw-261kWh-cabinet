window.I18N_DATA = window.I18N_DATA || {};
window.I18N_DATA.bs = {
  meta: {
    title: "KONJA POWER | 125kW/261kWh Industrijski Sistem Pohrane Energije sa Tečnim Hlađenjem",
    description: "All-in-one sistem za skladištenje energije 125kW / 261kWh sa tečnim hlađenjem za poslovne objekte, EPC i solarne instalatere.",
    keywords: "pohrana energije 125kW 261kWh, industrijski BESS, tečno hlađenje, KONJA POWER"
  },
  nav: {
    overview: "Primjene",
    architecture: "Arhitektura",
    specs: "Specifikacije",
    caseStudy: "Studija slučaja",
    inquiry: "Kontakt",
    cta: "Zatražite ponudu"
  },
  hero: {
    badge: "Model KJ-BESS-125-261L · IP55 vanjska izvedba · C4 zaštita od korozije",
    titleStart: "125kW / 261kWh s tekućim hlađenjem",
    titleHighlight: "Sve-u-jednom K&I BESS ormar",
    subtitle: "Dizajnirano za evropske i globalne solarne instalatere, EPC izvođače te komercijalne i industrijske objekte. Integrira 5×314Ah LFP modula, 125kW dvosmjerni PCS, tekuće hlađenje, dvoetažni aerosolni sistem za gašenje požara i AI EMS u kompaktnoj površini od 1,35 m².",
    primaryCta: "Zatražite B2B ponudu",
    secondaryCta: "Pogledajte tehničke specifikacije",
    stats: [
      { value: "261.2 kWh", label: "Nazivna energija (≥242 kWh iskoristivo)" },
      { value: "125 kW", label: "Nazivna izlazna AC snaga" },
      { value: "≥98,5%", label: "Maks. efikasnost PCS-a" },
      { value: "20 ms", label: "Min. prebacivanje s mreže / na mrežu" }
    ],
    angleFront: "Prednja strana",
    angleLeft: "Lijeva strana",
    angleRight: "Desna strana"
  },
  overview: {
    eyebrow: "Komercijalna vrijednost i scenariji",
    title: "Četiri motora prihoda i otpornosti u jednom ormaru",
    subtitle: "Napravljeno za smanjenje vršnih opterećenja, maksimiziranje sam potrošnje krovne solarne energije i zaštitu kritičnih potrošača uz minimalne građevinske radove na lokaciji.",
    cards: [
      {
        title: "Brijanje vrhova i pomicanje opterećenja",
        desc: "Automatski se puni tokom sati van vršnog opterećenja s nižom tarifom i prazni tokom skupih vršnih perioda korištenjem ugrađenog AI EMS raspoređivanja."
      },
      {
        title: "Integracija fotonapona i skladištenja",
        desc: "Apsorbira višak proizvodnje solarne energije za večernju upotrebu, ublažavajući ograničenja izvoza u mrežu i ubrzavajući povrat investicije (ROI) na evropskim K&I lokacijama."
      },
      {
        title: "Upravljanje naknadama za vršno opterećenje",
        desc: "Ograničava maksimalno povlačenje iz mreže s nazivnom snagom od 125kW (110% kontinuirano / 120% preopterećenje 1 min) kako bi se izbjegle skupe kazne distributera električne energije za kapacitet."
      },
      {
        title: "Hitno rezervno napajanje",
        desc: "Bešavno prelazi u vanmrežni (off-grid) VF način rada za samo 20 ms uz 100% mogućnost nesimetričnog opterećenja kako bi ključne operacije nastavile raditi."
      }
    ]
  },
  architecture: {
    eyebrow: "Sistemsko inženjerstvo i sigurnost",
    title: "Integrisani podsisitemi konstruisani za vijek trajanja od 15 godina",
    subtitle: "Svaki ormar se isporučuje fabrički sklopljen i prethodno testiran, kombinujući termičku preciznost, aktivnu zaštitu od požara i inteligentno upravljanje od ruba do oblaka.",
    items: [
      {
        tag: "Termička preciznost",
        title: "5,0 kW tekuće hlađenje i odvlaživanje",
        desc: "Kućišta baterijskih paketa llivena pod pritiskom sadrže integralno oblikovane kanale za tekuće hlađenje kako bi se uklonio rizik od curenja. Potpuno automatsko hlađenje počinje na 29°C, a grijanje na 12°C, koristeći rashladnu tekućinu s 50% etilen glikola i tačkom ledišta od -40°C. Ugrađeni odvlaživač zraka radi automatski između 70% pokretanja i 50% zaustavljanja relativne vlažnosti (RH).",
        points: [
          "Kapacitet hlađenja 5,0 kW / grijanja 2,0 kW",
          "Nazivni cirkulacijski protok: 46,5 L/min pri 60 kPa",
          "IPX5 jedinica za tekuće hlađenje (tip ladice)",
          "Radna temperatura okoline: od -20°C do +50°C"
        ]
      },
      {
        tag: "Aktivna zaštita od požara",
        title: "Aerosolno suzbijanje požara na nivou paketa i klastera",
        desc: "Dvoetažna odbrana štiti pojedinačne baterijske module i cijeli ormar. Termički aktivirane jedinice na nivou paketa se aktiviraju na 185±10°C, dok detektori dima i temperature na nivou klastera aktiviraju aerosolno gašenje požara cijelog ormara s vremenom pražnjenja ≤15s.",
        points: [
          "Dvostruka električno-termička aktivacija paketa (pražnjenje ≤15s)",
          "Zaštita klastera: koncentracija aerosola 100 g/m³",
          "10-godišnji efektivni vijek trajanja suzbijanja požara",
          "Integrisani ventil za rasterećenje pritiska i senzor curenja vode"
        ]
      },
      {
        tag: "Konverzija energije",
        title: "125kW dvosmjerni PCS i HV upravljačka kutija",
        desc: "Podržava trofaznu četvorožičnu mrežnu vezu od 400V AC s PQ upravljanjem za optimizaciju povezivanja na mrežu i VF upravljanje za rezervno napajanje van mreže. Visokonaponska kutija integriše BCU, krug predpunjenja, osigurače i brzu izolaciju za siguran rad i održavanje.",
        points: [
          "DC raspon: 615V–950V (Klaster: 728V–949V)",
          "THDi ≤3% pri punom opterećenju · Faktor snage -1 do +1",
          "Preopterećenje: 110% kontinuirano / 120% (1 min)",
          "Pametno zračno hlađenje · Buka ≤75 dB · IP20 unutrašnja zaštita"
        ]
      },
      {
        tag: "Rubna i oblačna kontrola",
        title: "AI EMS kontroler i Cloud SCADA platforma",
        desc: "Industrijski četvorojezgarni ARM kontroler (Broadcom BCM2711, 4GB RAM, 16GB eMMC) lokalno povezuje BMS, PCS, Acrel ADL400 mjerač snage, hlađenje i zaštitu od požara te se sinhronizuje s platformom u oblaku za daljinski nadzor, TOU optimizaciju i alarme za rad i održavanje (O&M).",
        points: [
          "Lokalni ekran osjetljiv na dodir za SCADA sistem na lokaciji i otklanjanje grešaka",
          "Sučelja: 2×Ethernet, 4×RS485, 2×CAN, 8DI/8DO",
          "Ugrađeni 4G CAT1 (opcionalno CAT4 / globalno)",
          "Strategije dispacha zasnovane na dinamičkim tarifama i opterećenju"
        ]
      }
    ]
  },
  specs: {
    eyebrow: "Tehničke specifikacije",
    title: "Inženjerski podaci za KJ-BESS-125-261L",
    subtitle: "Vrijednosti preuzete iz specifikacije proizvoda V1.2 (29.12.2025.). Certifikovano prema normama IEC62477, IEC61000, IEC62619 i UN38.3.",
    tabs: {
      system: "Sistem",
      battery: "Baterija i paket",
      pcs: "PCS i AC",
      cooling: "Tekuće hlađenje",
      fire: "Sigurnost od požara"
    },
    tables: {
      system: [
        ["Model", "KJ-BESS-125-261L"],
        ["Nazivna energija", "261 kWh (261,248 kWh nazivno)"],
        ["Iskoristiva energija", "≥242 kWh"],
        ["Nazivna izlazna snaga", "125 kW"],
        ["Nazivna struja DC punjenja / pražnjenja", "157 A"],
        ["Temperatura radnog okruženja", "-20°C ~ 50°C"],
        ["Projektovani vijek trajanja", "15 godina"],
        ["Zaštita kućišta / Zaštita od korozije", "IP55 / C4"],
        ["Dimenzije (Š × V × D)", "1000 × 2250 × 1350 mm"],
        ["Težina", "≈ 2500 kg"],
        ["Sredstvo za gašenje požara", "Aerosol (nivo paketa + klastera)"],
        ["Certifikati", "IEC62477 / IEC61000 / IEC62619 / UN38.3"]
      ],
      battery: [
        ["Hemija i kapacitet ćelija", "LFP 314Ah (3,2V, 1004,8Wh)"],
        ["Dimenzije / težina ćelije", "173,7 × 207,2 × 71,7 mm · 5,6 ± 0,3 kg"],
        ["Konfiguracija baterijskog paketa", "1P52S · 166,4V · 52,2496 kWh (kućište liveno pod pritiskom)"],
        ["Raspon radnog napona paketa", "145,6V ~ 187,2V"],
        ["Dimenzije / težina paketa", "790 × 245,5 × 1135 mm · ≈330 kg"],
        ["Konfiguracija baterijskog klastera", "5 paketa (1P260S) · ukupno 260 ćelija"],
        ["Nazivni napon / raspon klastera", "832V (728V ~ 949V)"],
        ["Nazivna snaga / težina klastera", "130,624 kW · ≈1650 kg"],
        ["BMS arhitektura", "Dvostepena (BMU + BCU)"],
        ["Maks. napon / struja HV kutije", "1000V / 200A (RS485 na EMS, CAN na PCS/paket)"]
      ],
      pcs: [
        ["Nazivna AC snaga (na mreži)", "125 kW"],
        ["Mogućnost preopterećenja", "110% (kontinuirano), 120% (1 min)"],
        ["Raspon DC napona / maks. struja", "615V ~ 950V / 198A"],
        ["AC priključak i nazivni napon", "Trofazni četvorožični, 400V (-15% ~ +10%)"],
        ["Nazivna AC struja", "180 A"],
        ["Raspon mrežne frekvencije", "50Hz / 60Hz ± 2,5Hz"],
        ["THDi / DC komponenta", "≤3% (puno opterećenje) / ≤0,5%"],
        ["Faktor snage", "-1 ~ +1"],
        ["Maks. efikasnost konverzije", "≥98,5%"],
        ["Vrijeme prebacivanja s mreže / na mrežu", "Minimalno 20 ms"],
        ["Izlazni napon van mreže / THDu", "400V ± 3% / <3% (linearno opterećenje)"],
        ["Kapacitet nesimetričnog opterećenja", "100%"]
      ],
      cooling: [
        ["Kapacitet hlađenja / grijanja", "5,0 kW hlađenje / 2,0 kW grijanje"],
        ["Specifikacija rashladne tekućine", "Vodena otopina 50% etilen glikola (tačka ledišta -40°C)"],
        ["Rashladni medij", "R134a"],
        ["Nazivni cirkulacijski protok", "46,5 L/min pri 60 kPa"],
        ["Temperatura izlazne vode", "18°C"],
        ["Pragovi upravljanja", "Početak hlađenja: 29°C · Početak grijanja: 12°C"],
        ["Maks. potrošnja energije", "3,60 kW (2,50 kW hlađenje / 2,35 kW grijanje)"],
        ["Snaga pumpe za samo-cirkulaciju", "0,25 kW"],
        ["Napajanje", "220~240V AC, 50/60Hz (maks. 19,2A)"],
        ["Dimenzije / težina (suho)", "700 × 900 × 245 mm · 75 kg (tip ladice)"],
        ["Zaštita / nadmorska visina", "IPX5 (vanjski IP55 ormar) · do 4000m"]
      ],
      fire: [
        ["Aktiviranje na nivou paketa", "Dvostruko električno-termičko pokretanje (185 ± 10°C)"],
        ["Pražnjenje / pokrivenost na nivou paketa", "≤15 s · zapremina zaštite 2 m³"],
        ["Težina / veličina jedinice na nivou paketa", "380 ± 40 g · 155 × 104 × 16 mm"],
        ["Senzori na nivou klastera", "Kompozitni detektori dima i topline"],
        ["Temperatura aktiviranja na nivou klastera", "180 ± 10°C (struja aktiviranja ≥700 mA DC)"],
        ["Kašnjenje / pražnjenje na nivou klastera", "Kašnjenje ≤5 s · trajanje pražnjenja ≤15 s"],
        ["Koncentracija na nivou klastera", "100 g/m³ (pokrivenost 1,5 m³ po jedinici)"],
        ["Težina / veličina jedinice na nivou klastera", "1,5 kg · Φ76 × 130 mm"],
        ["Efektivni vijek trajanja", "10 godina (i za pakete i za jedinice klastera)"]
      ]
    }
  },
  caseStudy: {
    eyebrow: "Dokazana primjena u Evropi",
    title: "Brijanje vrhova i pomicanje opterećenja u hotelijerstvu — Poljska",
    desc: "Hotel u Poljskoj suočio se s visokim mjesečnim računima za električnu energiju uzrokovanim koncentrisanom potražnjom tokom sati s vršnim tarifama. Instalacija KONJA 125kW / 261kWh BESS-a s tekućim hlađenjem omogućila je automatsku arbitražu i optimizaciju vršnog opterećenja.",
    highlights: [
      "Punjenje van vršnih sati automatski skladišti jeftinu mrežnu električnu energiju preko noći.",
      "Pražnjenje tokom vršnih sati kompenzira visoke tarife tokom dnevnih i večernjih vrhova popunjenosti.",
      "Ugrađeni AI EMS dinamički upravlja rasporedom bez ikakve ručne intervencije."
    ],
    cta: "Zatražite slično rješenje"
  },
  inquiry: {
    eyebrow: "B2B projektni upit",
    title: "Zatražite prilagođenu ponudu i tehnički paket",
    subtitle: "Podijelite kapacitet svog projekta i ciljanu zemlju. Naš inženjerski prodajni tim odgovara direktno s tehničkim listom, rokovima isporuke, CIF/DDP cijenama i procjenom povrata ulaganja (ROI).",
    directTitle: "Direktan kontakt",
    emailLabel: "Poslovna e-adresa",
    whatsappLabel: "WhatsApp / Direktno",
    websiteLabel: "Službena web stranica",
    commitmentTitle: "Obaveza odgovora",
    commitmentText: "Početni inženjerski odgovor u roku od 12 radnih sati (pon–sub, UTC+8) uključujući PDF specifikaciju proizvoda i indikativnu ponudu.",
    form: {
      company: "Naziv kompanije *",
      companyPlaceholder: "npr. SolarTech GmbH",
      country: "Zemlja / Regija *",
      countryPlaceholder: "npr. Njemačka, Poljska, Italija",
      capacity: "Kapacitet projekta *",
      capacityOptions: [
        "1 jedinica (125kW / 261kWh)",
        "2–4 jedinice (522 kWh – 1,04 MWh)",
        "5–10 jedinica (1,3 – 2,6 MWh)",
        "Komunalni / Kontejnerski (> 2,6 MWh)",
        "Distributer / Probni uzorak"
      ],
      email: "Poslovna e-adresa *",
      emailPlaceholder: "name@company.com",
      phone: "WhatsApp / Telefon *",
      phonePlaceholder: "+49 170 1234567",
      message: "Napomene o projektu (opcionalno)",
      messagePlaceholder: "Mrežni napon, lokacija unutra/vani, fotonaponski kapacitet, ciljani datum isporuke...",
      submit: "Pošaljite upit za projekt",
      submitting: "Slanje...",
      successTitle: "Upit je uspješno primljen",
      successText: "Hvala vam što ste kontaktirali KONJA POWER. Naš tim će vas uskoro kontaktirati putem e-pošte ili WhatsApp-a.",
      errorTitle: "Slanje nije uspjelo",
      errorText: "Molimo provjerite svoju vezu ili nam pošaljite e-poruku direktno na Tim@konjapower.com."
    }
  },
  footer: {
    copyright: "© 2026 KONJA POWER — Shenzhen Konja Green Power Technology Co., Ltd.",
    address: "Room 7018, Derong Bldg, Longgang Avenue, Longgang District, Shenzhen, China"
  }
};