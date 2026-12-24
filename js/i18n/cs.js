window.I18N_DATA = window.I18N_DATA || {};
window.I18N_DATA.cs = {
  meta: {
    title: "KONJA POWER | Průmyslové Bateriové Úložiště 125kW/261kWh s Kapalinovým Chlazením",
    description: "All-in-one bateriové úložiště energie 125kW / 261kWh s kapalinovým chlazením pro firmy, EPC a solární instalatéry v Evropě. IP55, AI EMS.",
    keywords: "bateriové úložiště 125kW 261kWh, průmyslový BESS, kapalinové chlazení, peak shaving, fotovoltaika firmy, KONJA POWER"
  },
  nav: {
    overview: "Aplikace",
    architecture: "Architektura",
    specs: "Specifikace",
    caseStudy: "Případová studie",
    inquiry: "Kontakt",
    cta: "Získat cenovou nabídku"
  },
  hero: {
    badge: "Model KJ-BESS-125-261L · IP55 Venkovní · C4 Antikorozní",
    titleStart: "125kW / 261kWh Kapalinou chlazený",
    titleHighlight: "All-in-One C&I BESS Kabinet",
    subtitle: "Navrženo pro evropské a globální solární instalatéry, EPC dodavatele a komerční i průmyslové provozy. Integruje 5×314Ah LFP modulů, 125kW obousměrný PCS, kapalinové chlazení, dvouúrovňový aerosolový hasicí systém a AI EMS v kompaktním půdorysu 1,35 m².",
    primaryCta: "Vyžádat B2B nabídku",
    secondaryCta: "Zobrazit technické specifikace",
    stats: [
      { value: "261,2 kWh", label: "Jmenovitá energie (≥242 kWh využitelná)" },
      { value: "125 kW", label: "Jmenovitý AC výstupní výkon" },
      { value: "≥98,5%", label: "Max. účinnost PCS" },
      { value: "20 ms", label: "Min. doba přepnutí on/off-grid" }
    ],
    angleFront: "Přední",
    angleLeft: "Levá",
    angleRight: "Pravá"
  },
  overview: {
    eyebrow: "Komerční hodnota a scénáře",
    title: "Čtyři motory pro příjmy a odolnost v jednom kabinetu",
    subtitle: "Sestaveno pro snížení poplatků za rezervovaný příkon, maximalizaci vlastní spotřeby střešní FVE a zabezpečení kritických zátěží s minimálními stavebními úpravami na místě.",
    cards: [
      {
        title: "Špičková regulace a posun zátěže (Peak Shaving)",
        desc: "Automaticky nabíjí během levnějších hodin mimo špičku a vybíjí během drahých špičkových časových oken pomocí vestavěného plánování AI EMS."
      },
      {
        title: "Integrace FVE + Úložiště",
        desc: "Absorbuje přebytečnou solární výrobu pro večerní použití, zmírňuje limity dodávek do sítě a urychluje návratnost investic (ROI) projektů v evropských C&I areálech."
      },
      {
        title: "Správa poplatků za rezervovaný příkon",
        desc: "Omezuje maximální odběr ze sítě pomocí jmenovitého výkonu 125 kW (110 % trvalé / 120 % přetížení po dobu 1 min), aby se předešlo nákladným sankcím za kapacitu."
      },
      {
        title: "Nouzové záložní napájení",
        desc: "Plynule přepíná do ostrovního režimu VF za pouhých 20 ms se 100% schopností nesymetrického zatížení pro udržení provozu nezbytných aplikací."
      }
    ]
  },
  architecture: {
    eyebrow: "Systémové inženýrství a bezpečnost",
    title: "Integrované subsystémy navržené pro 15letou životnost",
    subtitle: "Každý kabinet je dodáván kompletně sestavený a předem otestovaný z výroby, kombinuje tepelnou přesnost, aktivní požární ochranu a inteligentní správu od cloudu až po edge zařízení.",
    items: [
      {
        tag: "Tepelná přesnost",
        title: "5,0 kW kapalinové chlazení a odvlhčování",
        desc: "Tlakově lité kryty bateriových bloků obsahují integrovaně tvarované kanály pro kapalinové chlazení, což eliminuje riziko úniku. Plně automatické chlazení se spouští při 29 °C a vytápění při 12 °C, přičemž se používá 50% roztok etylenglykolu s bodem tuhnutí -40 °C. Vestavěný odvlhčovač běží automaticky mezi 70 % (start) a 50 % (stop) relativní vlhkosti.",
        points: [
          "Chladicí výkon 5,0 kW / topný výkon 2,0 kW",
          "Jmenovitý oběhový průtok: 46,5 l/min při 60 kPa",
          "Jednotka kapalinového chlazení IPX5 (šuplíkový typ)",
          "Provozní teplota okolí: -20 °C až +50 °C"
        ]
      },
      {
        tag: "Aktivní požární bezpečnost",
        title: "Aerosolové hašení na úrovni modulů a clusterů",
        desc: "Dvojvrstvá obrana chrání jak jednotlivé bateriové moduly, tak celý kabinet. Teplotně aktivované jednotky v modulech reagují při 185 ± 10 °C, zatímco detektory kouře a teploty na úrovni clusteru aktivují celoprostorové aerosolové hašení s dobou vypuštění ≤15 s.",
        points: [
          "Dvojitá elektro-tepelná aktivace modulu (vypuštění ≤15 s)",
          "Ochrana clusteru: koncentrace aerosolu 100 g/m³",
          "10letá efektivní životnost požárního hašení",
          "Integrovaný přetlakový ventil a senzor úniku vody"
        ]
      },
      {
        tag: "Přeměna energie",
        title: "125kW obousměrný PCS a vysokonapěťová řídicí skříň",
        desc: "Podporuje třífázové čtyřvodičové připojení k 400V AC síti s řízením PQ pro optimalizaci v síti (grid-tied) a řízení VF pro zálohování mimo síť (off-grid). Vysokonapěťová skříň integruje BCU, přednabíjecí obvod, pojistky a rychlé odpojení pro bezpečný provoz a údržbu.",
        points: [
          "Rozsah DC: 615 V – 950 V (Cluster: 728 V – 949 V)",
          "THDi ≤3 % při plném zatížení · Účiník -1 až +1",
          "Přetížení: 110 % trvalé / 120 % (1 min)",
          "Chytré vzduchové chlazení · Hluk ≤75 dB · Vnitřní IP20"
        ]
      },
      {
        tag: "Edge + Cloud řízení",
        title: "AI EMS ovladač a cloudová SCADA platforma",
        desc: "Průmyslový čtyřjádrový ARM řadič (Broadcom BCM2711, 4 GB RAM, 16 GB eMMC) propojuje BMS, PCS, elektroměr Acrel ADL400, chlazení a požární bezpečnost lokálně a synchronizuje se s cloudovou platformou pro vzdálený dohled, TOU optimalizaci a provozní/údržbová upozornění.",
        points: [
          "Lokální dotyková obrazovka pro místní SCADA a ladění",
          "Rozhraní: 2×Ethernet, 4×RS485, 2×CAN, 8DI/8DO",
          "Vestavěná 4G CAT1 (volitelně CAT4 / globální)",
          "Dynamické strategie dispečinku na základě tarifů a zátěže"
        ]
      }
    ]
  },
  specs: {
    eyebrow: "Technické specifikace",
    title: "Technická data KJ-BESS-125-261L",
    subtitle: "Hodnoty vycházejí z produktové specifikace V1.2 (29. 12. 2025). Certifikováno dle IEC62477, IEC61000, IEC62619 a UN38.3.",
    tabs: {
      system: "Systém",
      battery: "Baterie a modul",
      pcs: "PCS a AC",
      cooling: "Kapalinové chlazení",
      fire: "Požární bezpečnost"
    },
    tables: {
      system: [
        ["Model", "KJ-BESS-125-261L"],
        ["Jmenovitá energie", "261 kWh (jmenovitě 261,248 kWh)"],
        ["Využitelná energie", "≥242 kWh"],
        ["Jmenovitý výstupní výkon", "125 kW"],
        ["Jmenovitý DC nabíjecí / vybíjecí proud", "157 A"],
        ["Teplota pracovního prostředí", "-20 °C ~ 50 °C"],
        ["Projektovaná životnost", "15 let"],
        ["Krytí skříně / antikorozní ochrana", "IP55 / C4"],
        ["Rozměry (Š × V × H)", "1000 × 2250 × 1350 mm"],
        ["Hmotnost", "≈ 2500 kg"],
        ["Hasicí médium", "Aerosol (úroveň modulu + clusteru)"],
        ["Certifikace", "IEC62477 / IEC61000 / IEC62619 / UN38.3"]
      ],
      battery: [
        ["Chemie a kapacita článku", "LFP 314Ah (3,2V, 1004,8Wh)"],
        ["Rozměry / hmotnost článku", "173,7 × 207,2 × 71,7 mm · 5,6 ± 0,3 kg"],
        ["Konfigurace bateriového modulu", "1P52S · 166,4 V · 52,2496 kWh (tlakově litý kryt)"],
        ["Rozsah provozního napětí modulu", "145,6 V ~ 187,2 V"],
        ["Rozměry / hmotnost modulu", "790 × 245,5 × 1135 mm · ≈330 kg"],
        ["Konfigurace bateriového clusteru", "5 modulů (1P260S) · celkem 260 článků"],
        ["Jmenovité napětí / rozsah clusteru", "832 V (728 V ~ 949 V)"],
        ["Jmenovitý výkon / hmotnost clusteru", "130,624 kW · ≈1650 kg"],
        ["Architektura BMS", "Dvojúrovňová (BMU + BCU)"],
        ["Max. napětí / proud HV skříně", "1000 V / 200 A (RS485 do EMS, CAN do PCS/modulu)"]
      ],
      pcs: [
        ["Jmenovitý AC výkon (On-Grid)", "125 kW"],
        ["Přetížitelnost", "110 % (trvale), 120 % (1 min)"],
        ["Rozsah DC napětí / max. proud", "615 V ~ 950 V / 198 A"],
        ["AC připojení a jmenovité napětí", "Třífázové čtyřvodičové, 400 V (-15 % ~ +10 %)"],
        ["Jmenovitý AC proud", "180 A"],
        ["Rozsah frekvence sítě", "50 Hz / 60 Hz ± 2,5 Hz"],
        ["THDi / DC složka", "≤3 % (plné zatížení) / ≤0,5 %"],
        ["Účiník", "-1 ~ +1"],
        ["Max. účinnost konverze", "≥98,5 %"],
        ["Doba přepnutí on/off-grid", "Minimálně 20 ms"],
        ["Výstupní napětí / THDu v ostrovním režimu", "400 V ± 3 % / <3 % (lineární zátěž)"],
        ["Kapacita nesymetrického zatížení", "100 %"]
      ],
      cooling: [
        ["Chladicí / topný výkon", "5,0 kW chlazení / 2,0 kW topení"],
        ["Specifikace chladicí kapaliny", "50% vodný roztok etylenglykolu (bod tuhnutí -40 °C)"],
        ["Chladivo", "R134a"],
        ["Jmenovitý oběhový průtok", "46,5 l/min při 60 kPa"],
        ["Teplota výstupní vody", "18 °C"],
        ["Řídicí prahy", "Spuštění chlazení: 29 °C · Spuštění topení: 12 °C"],
        ["Max. příkon", "3,60 kW (2,50 kW chlazení / 2,35 kW topení)"],
        ["Výkon čerpadla vlastní cirkulace", "0,25 kW"],
        ["Napájení", "220~240 V AC, 50/60 Hz (max. 19,2 A)"],
        ["Rozměry / hmotnost (suché)", "700 × 900 × 245 mm · 75 kg (šuplíkový typ)"],
        ["Krytí / nadmořská výška", "IPX5 (venkovní IP55 kabinet) · až 4000 m"]
      ],
      fire: [
        ["Aktivace na úrovni modulu", "Dvojitý elektro-tepelný start (185 ± 10 °C)"],
        ["Vypuštění / pokrytí na úrovni modulu", "≤15 s · chráněný objem 2 m³"],
        ["Hmotnost / rozměr jednotky modulu", "380 ± 40 g · 155 × 104 × 16 mm"],
        ["Senzory na úrovni clusteru", "Kombinované detektory kouře a tepla"],
        ["Teplota aktivace na úrovni clusteru", "180 ± 10 °C (spouštěcí proud ≥700 mA DC)"],
        ["Zpoždění / vypuštění na úrovni clusteru", "Zpoždění ≤5 s · doba vypuštění ≤15 s"],
        ["Koncentrace na úrovni clusteru", "100 g/m³ (pokrytí 1,5 m³ na jednotku)"],
        ["Hmotnost / rozměr jednotky clusteru", "1,5 kg · Φ76 × 130 mm"],
        ["Efektivní životnost", "10 let (pro jednotky modulu i clusteru)"]
      ]
    }
  },
  caseStudy: {
    eyebrow: "Ověřené nasazení v Evropě",
    title: "Špičková regulace a posun zátěže v hotelnictví — Polsko",
    desc: "Hotel v Polsku čelil vysokým měsíčním účtům za elektřinu způsobeným koncentrovaným odběrem během hodin s vysokou tarifní sazbou. Nasazení kapalinou chlazeného BESS systému KONJA 125 kW / 261 kWh umožnilo automatizovanou cenovou arbitráž a optimalizaci odběru.",
    highlights: [
      "Noční nabíjení přes noc automaticky ukládá levnou elektřinu ze sítě.",
      "Vybíjení během špičky kompenzuje vysoké tarify během denní a večerní špičky obsazenosti.",
      "Vestavěný AI EMS spravuje harmonogramy dynamicky bez nutnosti lidského zásahu."
    ],
    cta: "Vyžádat podobné řešení"
  },
  inquiry: {
    eyebrow: "Poptávka B2B projektu",
    title: "Získejte řešení na míru a technický balíček",
    subtitle: "Sdělte nám kapacitu vašeho projektu a cílovou zemi. Náš inženýrský prodejní tým vám obratem odpoví a zašle datový list, dodací lhůtu, nacenění CIF/DDP a odhad ROI.",
    directTitle: "Přímý kontakt",
    emailLabel: "Firemní e-mail",
    whatsappLabel: "WhatsApp / Přímý kontakt",
    websiteLabel: "Oficiální webové stránky",
    commitmentTitle: "Závazek odpovědi",
    commitmentText: "Úvodní technická odpověď do 12 pracovních hodin (Po–So, UTC+8) včetně PDF specifikace produktu a orientační cenové nabídky.",
    form: {
      company: "Název společnosti *",
      companyPlaceholder: "např. SolarTech GmbH",
      country: "Země / Region *",
      countryPlaceholder: "např. Německo, Polsko, Itálie",
      capacity: "Kapacita projektu *",
      capacityOptions: [
        "1 jednotka (125 kW / 261 kWh)",
        "2–4 jednotky (522 kWh – 1,04 MWh)",
        "5–10 jednotek (1,3 – 2,6 MWh)",
        "Utility / Kontejnerové (> 2,6 MWh)",
        "Distributor / Zkušební vzorek"
      ],
      email: "Pracovní e-mail *",
      emailPlaceholder: "jmeno@spolecnost.cz",
      phone: "WhatsApp / Telefon *",
      phonePlaceholder: "+420 123 456 789",
      message: "Poznámky k projektu (volitelné)",
      messagePlaceholder: "Síťové napětí, vnitřní/venkovní instalace, kapacita FVE, cílové datum dodání...",
      submit: "Odeslat poptávku projektu",
      submitting: "Odesílá se...",
      successTitle: "Poptávka byla úspěšně přijata",
      successText: "Děkujeme, že jste kontaktovali KONJA POWER. Náš tým se vám brzy ozve prostřednictvím e-mailu nebo WhatsAppu.",
      errorTitle: "Odeslání se nezdařilo",
      errorText: "Zkontrolujte prosím připojení k internetu nebo nám napište přímo na Tim@konjapower.com."
    }
  },
  footer: {
    copyright: "© 2026 KONJA POWER — Shenzhen Konja Green Power Technology Co., Ltd.",
    address: "Room 7018, Derong Bldg, Longgang Avenue, Longgang District, Shenzhen, Čína"
  }
};