window.I18N_DATA = window.I18N_DATA || {};
window.I18N_DATA.sv = {
  meta: {
    title: "KONJA POWER | 125kW/261kWh Vätskekyld Kommersiell Energilagring (BESS)",
    description: "Allt-i-ett 125kW / 261kWh vätskekyld batterilagring för kommersiella och industriella fastigheter, solcellsinstallatörer och EPC i Europa.",
    keywords: "energilagring 125kW 261kWh, batterilager företag, vätskekyld BESS, effekttoppskapning, solceller batteri, KONJA POWER"
  },
  nav: {
    overview: "Applikationer",
    architecture: "Arkitektur",
    specs: "Specifikationer",
    caseStudy: "Fallstudie",
    inquiry: "Kontakt",
    cta: "Begär offert"
  },
  hero: {
    badge: "Modell KJ-BESS-125-261L · IP55 Utomhus · C4 Korrosionsskydd",
    titleStart: "125kW / 261kWh Vätskekyld",
    titleHighlight: "Alt-i-ett C&I BESS-batteriskåp",
    subtitle: "Utvecklat för europeiska och globala solcellsinstallatörer, EPC-företag samt kommersiella och industriella anläggningar. Integrerar 5 st. 314Ah LFP-moduler, 125kW dubbelriktad PCS, vätskekylning, tvåstegs aerosolbrandsläckning och AI EMS i ett kompakt fotavtryck på 1,35 m².",
    primaryCta: "Begär B2B-offert",
    secondaryCta: "Visa tekniska specifikationer",
    stats: [
      { value: "261,2 kWh", label: "Nominell energi (≥242 kWh användbar)" },
      { value: "125 kW", label: "Nominell AC-uteffekt" },
      { value: "≥98,5%", label: "Max. PCS-verkningsgrad" },
      { value: "20 ms", label: "Min. omkoppling on/off-grid" }
    ],
    angleFront: "Fram",
    angleLeft: "Vänster",
    angleRight: "Höger"
  },
  overview: {
    eyebrow: "Kommersiellt värde & scenarier",
    title: "Fyra intäkts- och resiliensmotorer i ett enda skåp",
    subtitle: "Byggt för att sänka effektavgifter, maximera egenanvändningen av taksolceller och skydda kritisk belastning med minimalt markarbete på plats.",
    cards: [
      {
        title: "Effekttoppstjämning & lastförflyttning",
        desc: "Laddar automatiskt under lågtaxa vid lågbelastning och urladdar under dyra topptimmar med hjälp av inbyggd AI EMS-styrning."
      },
      {
        title: "Integration av solceller + lagring",
        desc: "Lagrar överskottsenergi från solceller för kvällsanvändning, vilket minskar begränsningar för nätexport och snabbar upp projektets avkastning (ROI) på europeiska C&I-platser."
      },
      {
        title: "Hantering av effektavgifter",
        desc: "Begränsar maximalt nätuttag med 125kW märkeffekt (110% kontinuerligt / 120% i 1 min överbelastning) för att undvika kostnadsfria kapacitetsstraffavgifter från elbolaget."
      },
      {
        title: "Nödreservkraft",
        desc: "Växlar sömlöst till off-grid VF-läge på så lite som 20 ms med 100% obalanserad lastkapacitet för att hålla viktig verksamhet igång."
      }
    ]
  },
  architecture: {
    eyebrow: "Systemteknik & säkerhet",
    title: "Integrerade undersystem byggda för 15 års livslängd",
    subtitle: "Varje skåp levereras fabriksmonterat och förtestat, och kombinerar termisk precision, aktivt brandskydd och intelligent molnstyrning från edge till moln.",
    items: [
      {
        tag: "Termisk precision",
        title: "5,0 kW vätskekylning & avfuktning",
        desc: "Batterimodulernas höljen i pressgjuten aluminium har integrerat gjutna vätskekylningskanaler för att eliminera läckagerisk. Helautomatisk kylning startar vid 29°C och uppvärmning vid 12°C, med -40°C fryspunkt och 50% etylenglykolvätska. Inbyggd avfuktare körs automatiskt mellan 70% start och 50% stopp relativ fuktighet.",
        points: [
          "5,0 kW kylkapacitet / 2,0 kW värmekapacitet",
          "Nominellt cirkulationsflöde: 46,5 L/min vid 60 kPa",
          "IPX5 vätskekylenhet (lådtyp)",
          "Driftstemperatur omgivning: -20°C till +50°C"
        ]
      },
      {
        tag: "Aktiv brandsäkerhet",
        title: "Aerosolsläckning på modul- och klusternivå",
        desc: "Tvålagersförsvar skyddar både enskilda batterimoduler och hela skåpet. Värmeaktiverade modulenheter löser ut vid 185±10°C, medan rök- och temperaturdetektorer på klusternivå aktiverar aerosolsläckning för hela skåpet med ≤15 s utloppstid.",
        points: [
          "Dubbel elektrisk-termisk modulaktivering (≤15 s utlopp)",
          "Klysterskydd: 100 g/m³ aerosolkoncentration",
          "10 års effektiv livslängd för brandsläckning",
          "Inbyggd övertrycksventil och vattenläckagesensor"
        ]
      },
      {
        tag: "Effektomvandling",
        title: "125kW dubbelriktad PCS & HV-styrbox",
        desc: "Stöder trefas fyrledare 400V AC nätanslutning med PQ-styrning för nätansluten optimering och VF-styrning för off-grid-backup. Högspänningsboxen integrerar BCU, förladdningskrets, säkringar och snabbfrånskiljning för säker drift och underhåll.",
        points: [
          "DC-intervall: 615V–950V (kluster: 728V–949V)",
          "THDi ≤3% vid full last · Effektfaktor -1 till +1",
          "Överbelastning: 110% kontinuerligt / 120% (1 min)",
          "Smart luftkylning · ≤75 dB buller · IP20 intern"
        ]
      },
      {
        tag: "Edge + molnstyrning",
        title: "AI EMS-styrenhet & molnbaserad SCADA-plattform",
        desc: "Industriell fyrkärnig ARM-kontroller (Broadcom BCM2711, 4GB RAM, 16GB eMMC) ansluter BMS, PCS, Acrel ADL400 elmätare, kylning och brandsäkerhet lokalt och synkroniserar till molnplattformen för fjärrövervakning, optimering av eltariffer och driftlarm.",
        points: [
          "Lokal pekskärm för SCADA och felsökning på plats",
          "Gränssnitt: 2×Ethernet, 4×RS485, 2×CAN, 8DI/8DO",
          "Inbyggd 4G CAT1 (valfri CAT4 / global)",
          "Dynamiska tariffer och lastbaserade styrsystem"
        ]
      }
    ]
  },
  specs: {
    eyebrow: "Tekniska specifikationer",
    title: "Tekniska data för KJ-BESS-125-261L",
    subtitle: "Värden hämtade från produktspecifikation V1.2 (2025-12-29). Certifierad enligt IEC62477, IEC61000, IEC62619 och UN38.3.",
    tabs: {
      system: "System",
      battery: "Batteri & modul",
      pcs: "PCS & AC",
      cooling: "Vätskekylning",
      fire: "Brandsäkerhet"
    },
    tables: {
      system: [
        ["Modell", "KJ-BESS-125-261L"],
        ["Nominell energi", "261 kWh (261,248 kWh nominellt)"],
        ["Användbar energi", "≥242 kWh"],
        ["Nominell uteffekt", "125 kW"],
        ["Nominell DC-ladd-/urladdningsström", "157 A"],
        ["Arbetsmiljöns temperatur", "-20°C ~ +50°C"],
        ["Designad livslängd", "15 år"],
        ["Kapslingsklass / Korrosionsskydd", "IP55 / C4"],
        ["Mått (B × H × D)", "1000 × 2250 × 1350 mm"],
        ["Vikt", "≈ 2500 kg"],
        ["Brandsläckningsmedium", "Aerosol (modul- och klusternivå)"],
        ["Certifieringar", "IEC62477 / IEC61000 / IEC62619 / UN38.3"]
      ],
      battery: [
        ["Cellkemi & kapacitet", "LFP 314Ah (3,2V, 1004,8Wh)"],
        ["Cellens mått / vikt", "173,7 × 207,2 × 71,7 mm · 5,6 ± 0,3 kg"],
        ["Batterimodulens konfiguration", "1P52S · 166,4V · 52,2496 kWh (pressgjutet hölje)"],
        ["Modulens spänningsintervall vid drift", "145,6V ~ 187,2V"],
        ["Modulens mått / vikt", "790 × 245,5 × 1135 mm · ≈330 kg"],
        ["Batteriklusterkonfiguration", "5 moduler (1P260S) · 260 celler totalt"],
        ["Kluster märkspänning / intervall", "832V (728V ~ 949V)"],
        ["Kluster märkeffekt / vikt", "130,624 kW · ≈1650 kg"],
        ["BMS-arkitektur", "Två skikt (BMU + BCU)"],
        ["HV-box max. spänning / ström", "1000V / 200A (RS485 till EMS, CAN till PCS/modul)"]
      ],
      pcs: [
        ["Nominell AC-effekt (on-grid)", "125 kW"],
        ["Överbelastningskapacitet", "110% (kontinuerligt), 120% (1 min)"],
        ["DC-spänningsintervall / max. ström", "615V ~ 950V / 198A"],
        ["AC-anslutning & märkspänning", "Trefas fyrledare, 400V (-15% ~ +10%)"],
        ["Nominell AC-ström", "180 A"],
        ["Nätfrekvensens intervall", "50Hz / 60Hz ± 2,5Hz"],
        ["THDi / Likströmskomponent", "≤3% (full last) / ≤0,5%"],
        ["Effektfaktor", "-1 ~ +1"],
        ["Max. omvandlingsverkningsgrad", "≥98,5%"],
        ["Omkopplingstid on/off-grid", "Minst 20 ms"],
        ["Off-grid utspänning / THDu", "400V ± 3% / <3% (linjär last)"],
        ["Obalanserad lastkapacitet", "100%"]
      ],
      cooling: [
        ["Kyl- / värmekapacitet", "5,0 kW kylning / 2,0 kW uppvärmning"],
        ["Kylvätskespecifikation", "50% etylenglykol-vattenblandning (-40°C fryspunkt)"],
        ["Köldmedium", "R134a"],
        ["Nominellt cirkulationsflöde", "46,5 L/min vid 60 kPa"],
        ["Utgående vattentemperatur", "18°C"],
        ["Styrtrösklar", "Kylstart: 29°C · Värmestart: 12°C"],
        ["Max. energiförbrukning", "3,60 kW (2,50 kW kylning / 2,35 kW uppvärmning)"],
        ["Självcirkulationspumpens effekt", "0,25 kW"],
        ["Strömförsörjning", "220~240V AC, 50/60Hz (max 19,2A)"],
        ["Mått / vikt (torr)", "700 × 900 × 245 mm · 75 kg (lådtyp)"],
        ["Kapsling / altitud", "IPX5 (utomhus IP55-skåp) · upp till 4000m"]
      ],
      fire: [
        ["Aktivering på modulnivå", "Dubbel elektrisk-termisk start (185 ± 10°C)"],
        ["Utlopp / täckning på modulnivå", "≤15 s · 2 m³ skyddsvolym"],
        ["Enhetsvikt / storlek på modulnivå", "380 ± 40 g · 155 × 104 × 16 mm"],
        ["Sensorer på klusternivå", "Sammansatta rök- och värmedetektorer"],
        ["Aktiveringstemperatur på klusternivå", "180 ± 10°C (≥700 mA DC aktiveringsström)"],
        ["Fördröjning / utlopp på klusternivå", "≤5 s fördröjning · ≤15 s utloppstid"],
        ["Koncentration på klusternivå", "100 g/m³ (1,5 m³ täckning per enhet)"],
        ["Enhetsvikt / storlek på klusternivå", "1,5 kg · Φ76 × 130 mm"],
        ["Effektiv livslängd", "10 år (för både modul- och klusterenheter)"]
      ]
    }
  },
  caseStudy: {
    eyebrow: "Bevisad driftsättning i Europa",
    title: "Toppstjämning & lastförflyttning för hotell — Polen",
    desc: "Ett hotell i Polen stod inför höga månatliga elräkningar som drevs upp av koncentrerad elförbrukning under högtaxetimmar. Genom att installera ett vätskekyldt KONJA 125kW / 261kWh BESS-system möjliggjordes automatiserad arbitrage och efterfrågeoptimering.",
    highlights: [
      "Laddning vid lågbelastning lagrar automatiskt billig nätel över natten.",
      "Urladdning under högtimmarna kompenserar för höga tariffer under dagtid och kvällar.",
      "Inbyggd AI EMS hanterar scheman dynamiskt utan manuellt ingripande."
    ],
    cta: "Begär en liknande lösning"
  },
  inquiry: {
    eyebrow: "B2B-projektförfrågan",
    title: "Få en skräddarsydd offert och tekniskt paket",
    subtitle: "Dela med dig av din projektkapacitet och målland. Vårt sälj- och ingenjörsteam svarar direkt med datablad, ledtid, CIF/DDP-priser och ROI-beräkning.",
    directTitle: "Direktkontakt",
    emailLabel: "Företagets e-post",
    whatsappLabel: "WhatsApp / Direkt",
    websiteLabel: "Officiell webbplats",
    commitmentTitle: "Svarsåtagande",
    commitmentText: "Första tekniska svaret inom 12 affärstimmar (mån–lör, UTC+8) inklusive produktspecifikation i PDF-format och indikativ offert.",
    form: {
      company: "Företagsnamn *",
      companyPlaceholder: "t.ex. SolarTech GmbH",
      country: "Land / Region *",
      countryPlaceholder: "t.ex. Tyskland, Polen, Italien",
      capacity: "Projektkapacitet *",
      capacityOptions: [
        "1 enhet (125kW / 261kWh)",
        "2–4 enheter (522 kWh – 1,04 MWh)",
        "5–10 enheter (1,3 – 2,6 MWh)",
        "Utility / Containerbaserat (> 2,6 MWh)",
        "Distributör / Testprov"
      ],
      email: "Arbetsmejl *",
      emailPlaceholder: "namn@foretag.com",
      phone: "WhatsApp / Telefon *",
      phonePlaceholder: "+46 70 1234567",
      message: "Projektkommentarer (Valfritt)",
      messagePlaceholder: "Nätspänning, inomhus/utomhus, solcellskapacitet, önskat leveransdatum...",
      submit: "Skicka projektförfrågan",
      submitting: "Skickar...",
      successTitle: "Förfrågan mottagen framgångsrikt",
      successText: "Tack för att du kontaktar KONJA POWER. Vårt team kommer att kontakta dig inom kort via e-post eller WhatsApp.",
      errorTitle: "Inskickandet misslyckades",
      errorText: "Kontrollera din anslutning eller maila oss direkt på Tim@konjapower.com."
    }
  },
  footer: {
    copyright: "© 2026 KONJA POWER — Shenzhen Konja Green Power Technology Co., Ltd.",
    address: "Room 7018, Derong Bldg, Longgang Avenue, Longgang District, Shenzhen, Kina"
  }
};