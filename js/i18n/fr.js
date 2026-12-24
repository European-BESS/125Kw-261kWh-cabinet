window.I18N_DATA = window.I18N_DATA || {};
window.I18N_DATA.fr = {
  meta: {
    title: "KONJA POWER | Armoire de Stockage d'Énergie C&I 125kW/261kWh à Refroidissement Liquide",
    description: "Système de stockage d'énergie par batterie tout-en-un 125kW / 261kWh à refroidissement liquide pour installateurs solaires, EPC et sites industriels en Europe.",
    keywords: "stockage batterie 125kW 261kWh, BESS commercial et industriel, refroidissement liquide, écrêtage des pointes, autoconsommation solaire, KONJA POWER"
  },
  nav: {
    overview: "Applications",
    architecture: "Architecture",
    specs: "Spécifications",
    caseStudy: "Étude de cas",
    inquiry: "Contact",
    cta: "Obtenir un devis"
  },
  hero: {
    badge: "Modèle KJ-BESS-125-261L · Extérieur IP55 · Anti-corrosion C4",
    titleStart: "Refroidissement liquide 125 kW / 261 kWh",
    titleHighlight: "Armoire C&I BESS Tout-en-Un",
    subtitle: "Conçu pour les installateurs solaires européens et mondiaux, les EPC et les installations commerciales et industrielles. Intègre 5 modules LFP 314Ah, un PCS bidirectionnel de 125 kW, un refroidissement liquide, une suppression d'incendie par aérosol à double niveau et un EMS IA dans un encombrement compact de 1,35 m².",
    primaryCta: "Demander un devis B2B",
    secondaryCta: "Voir les spécifications techniques",
    stats: [
      { value: "261,2 kWh", label: "Énergie nominale (≥242 kWh utilisables)" },
      { value: "125 kW", label: "Puissance de sortie AC nominale" },
      { value: "≥98,5%", label: "Efficacité max. du PCS" },
      { value: "20 ms", label: "Commutation min. On/Off-Grid" }
    ],
    angleFront: "Avant",
    angleLeft: "Gauche",
    angleRight: "Droite"
  },
  overview: {
    eyebrow: "Valeur commerciale et scénarios",
    title: "Quatre moteurs de revenus et de résilience dans une seule armoire",
    subtitle: "Conçu pour réduire les frais de demande, maximiser l'autoconsommation PV en toiture et protéger les charges critiques avec un minimum de génie civil sur site.",
    cards: [
      {
        title: "Écrêtement des pointes et déplacement de charge",
        desc: "Se charge automatiquement pendant les heures creuses à bas tarif et se décharge pendant les périodes de pointe coûteuses grâce à la programmation EMS IA intégrée."
      },
      {
        title: "Intégration PV + Stockage",
        desc: "Absorbe le surplus de production solaire pour une utilisation en soirée, atténuant les limites d'exportation vers le réseau et accélérant le retour sur investissement des projets sur les sites C&I européens."
      },
      {
        title: "Gestion des frais de demande",
        desc: "Plafonne la puissance maximale tirée du réseau avec une sortie nominale de 125 kW (110% en continu / 120% en surcharge 1 min) pour éviter les pénalités de capacité coûteuses du fournisseur d'énergie."
      },
      {
        title: "Alimentation de secours d'urgence",
        desc: "Bascule de manière transparente vers le mode hors réseau VF en seulement 20 ms avec une capacité de charge 100% déséquilibrée pour maintenir les opérations essentielles en marche."
      }
    ]
  },
  architecture: {
    eyebrow: "Ingénierie système et sécurité",
    title: "Sous-systèmes intégrés conçus pour une durée de vie de 15 ans",
    subtitle: "Chaque armoire est livrée assemblée en usine et pré-testée, combinant précision thermique, protection active contre l'incendie et gestion intelligente de la périphérie au cloud.",
    items: [
      {
        tag: "Précision thermique",
        title: "Refroidissement liquide et déshumidification 5,0 kW",
        desc: "Les boîtiers de packs de batteries moulés sous pression disposent de canaux de refroidissement liquide moulés d'un seul tenant pour éliminer tout risque de fuite. Le refroidissement entièrement automatique démarre à 29°C et le chauffage à 12°C, utilisant un liquide de refroidissement au glycol d'éthylène à 50% avec un point de congélation de -40°C. Le déshumidificateur intégré fonctionne automatiquement entre 70% de déclenchement et 50% d'arrêt d'humidité relative (RH).",
        points: [
          "Capacité de refroidissement 5,0 kW / chauffage 2,0 kW",
          "Débit de circulation nominal : 46,5 L/min à 60 kPa",
          "Unité de refroidissement liquide IPX5 (type tiroir)",
          "Ambiance de fonctionnement : -20°C à +50°C"
        ]
      },
      {
        tag: "Sécurité incendie active",
        title: "Suppression par aérosol au niveau du pack + du cluster",
        desc: "La défense à double couche protège à la fois les modules de batterie individuels et l'ensemble de l'armoire. Les unités de pack activées thermiquement se déclenchent à 185±10°C, tandis que les détecteurs de fumée et de température au niveau du cluster activent la suppression d'aérosol pour toute l'armoire avec un temps de décharge ≤15s.",
        points: [
          "Activation double électrique-thermique du pack (décharge ≤15s)",
          "Protection du cluster : concentration d'aérosol de 100 g/m³",
          "Durée de vie efficace de suppression d'incendie de 10 ans",
          "Soupape de surpression intégrée et capteur de fuite d'eau"
        ]
      },
      {
        tag: "Conversion de puissance",
        title: "PCS bidirectionnel 125 kW et boîtier de commande HV",
        desc: "Prend en charge la connexion au réseau AC triphasé à quatre fils 400V avec contrôle PQ pour l'optimisation raccordée au réseau et contrôle VF pour la sauvegarde hors réseau. Le boîtier haute tension intègre le BCU, le circuit de pré-charge, les fusibles et l'isolation rapide pour une exploitation et une maintenance en toute sécurité.",
        points: [
          "Plage DC : 615V–950V (Cluster : 728V–949V)",
          "THDi ≤3% à pleine charge · Facteur de puissance -1 à +1",
          "Surcharge : 110% en continu / 120% (1 min)",
          "Refroidissement par air intelligent · Bruit ≤75 dB · Interne IP20"
        ]
      },
      {
        tag: "Contrôle Edge + Cloud",
        title: "Contrôleur EMS IA et plateforme SCADA Cloud",
        desc: "Contrôleur ARM quadricœur industriel (Broadcom BCM2711, 4 Go de RAM, 16 Go eMMC) connecte localement le BMS, le PCS, le compteur d'énergie Acrel ADL400, le refroidissement et la sécurité incendie, et se synchronise avec la plateforme cloud pour la surveillance à distance, l'optimisation TOU et les alertes O&M.",
        points: [
          "Écran tactile local pour SCADA et débogage sur site",
          "Interfaces : 2×Ethernet, 4×RS485, 2×CAN, 8DI/8DO",
          "4G CAT1 intégré (CAT4 optionnel / mondial)",
          "Stratégies de répartition dynamiques basées sur les tarifs et la charge"
        ]
      }
    ]
  },
  specs: {
    eyebrow: "Spécifications techniques",
    title: "Données d'ingénierie KJ-BESS-125-261L",
    subtitle: "Valeurs référencées à partir de la spécification produit V1.2 (29/12/2025). Certifié CEI62477, CEI61000, CEI62619 et UN38.3.",
    tabs: {
      system: "Système",
      battery: "Batterie & Pack",
      pcs: "PCS & AC",
      cooling: "Refroidissement liquide",
      fire: "Sécurité incendie"
    },
    tables: {
      system: [
        ["Modèle", "KJ-BESS-125-261L"],
        ["Énergie nominale", "261 kWh (261,248 kWh nominaux)"],
        ["Énergie utilisable", "≥242 kWh"],
        ["Puissance de sortie nominale", "125 kW"],
        ["Courant de charge / décharge DC nominal", "157 A"],
        ["Température de l'environnement de travail", "-20°C ~ 50°C"],
        ["Durée de vie nominale", "15 ans"],
        ["Protection de l'enveloppe / Anti-corrosion", "IP55 / C4"],
        ["Dimensions (L × H × P)", "1000 × 2250 × 1350 mm"],
        ["Poids", "≈ 2500 kg"],
        ["Moyen d'extinction d'incendie", "Aérosol (niveau Pack + Cluster)"],
        ["Certifications", "CEI62477 / CEI61000 / CEI62619 / UN38.3"]
      ],
      battery: [
        ["Chimie et capacité des cellules", "LFP 314Ah (3,2V, 1004,8Wh)"],
        ["Dimensions / Poids des cellules", "173,7 × 207,2 × 71,7 mm · 5,6 ± 0,3 kg"],
        ["Configuration du pack de batteries", "1P52S · 166,4V · 52,2496 kWh (boîtier moulé sous pression)"],
        ["Plage de tension de fonctionnement du pack", "145,6V ~ 187,2V"],
        ["Dimensions / Poids du pack", "790 × 245,5 × 1135 mm · ≈330 kg"],
        ["Configuration du cluster de batteries", "5 Packs (1P260S) · 260 cellules au total"],
        ["Tension nominale / Plage du cluster", "832V (728V ~ 949V)"],
        ["Puissance nominale / Poids du cluster", "130,624 kW · ≈1650 kg"],
        ["Architecture BMS", "À deux niveaux (BMU + BCU)"],
        ["Tension / Courant max. du boîtier HV", "1000V / 200A (RS485 vers EMS, CAN vers PCS/Pack)"]
      ],
      pcs: [
        ["Puissance AC nominale (On-Grid)", "125 kW"],
        ["Capacité de surcharge", "110% (en continu), 120% (1 min)"],
        ["Plage de tension DC / Courant max.", "615V ~ 950V / 198A"],
        ["Connexion AC et tension nominale", "Triphasé à quatre fils, 400V (-15% ~ +10%)"],
        ["Courant AC nominal", "180 A"],
        ["Plage de fréquence du réseau", "50 Hz / 60 Hz ± 2,5 Hz"],
        ["THDi / Composante DC", "≤3% (pleine charge) / ≤0,5%"],
        ["Facteur de puissance", "-1 ~ +1"],
        ["Efficacité max. de conversion", "≥98,5%"],
        ["Temps de commutation On/Off-Grid", "Minimum 20 ms"],
        ["Tension de sortie / THDu Off-Grid", "400V ± 3% / <3% (charge linéaire)"],
        ["Capacité de charge déséquilibrée", "100%"]
      ],
      cooling: [
        ["Capacité de refroidissement / chauffage", "Refroidissement 5,0 kW / Chauffage 2,0 kW"],
        ["Spécification du liquide de refroidissement", "Solution aqueuse de glycol d'éthylène à 50% (point de congélation -40°C)"],
        ["Réfrigérant", "R134a"],
        ["Débit de circulation nominal", "46,5 L/min à 60 kPa"],
        ["Température de l'eau de sortie", "18°C"],
        ["Seuils de contrôle", "Début de refroidissement : 29°C · Début de chauffage : 12°C"],
        ["Consommation électrique max.", "3,60 kW (2,50 kW refroidissement / 2,35 kW chauffage)"],
        ["Puissance de la pompe de circulation autonome", "0,25 kW"],
        ["Alimentation électrique", "220~240V AC, 50/60 Hz (max 19,2A)"],
        ["Dimensions / Poids (à sec)", "700 × 900 × 245 mm · 75 kg (type tiroir)"],
        ["Protection / Altitude", "IPX5 (armoire extérieure IP55) · jusqu'à 4000 m"]
      ],
      fire: [
        ["Activation au niveau du pack", "Démarrage double électrique-thermique (185 ± 10°C)"],
        ["Décharge / Couverture au niveau du pack", "≤15 s · Volume de protection de 2 m³"],
        ["Poids / Taille de l'unité au niveau du pack", "380 ± 40 g · 155 × 104 × 16 mm"],
        ["Capteurs au niveau du cluster", "Détecteurs composites de fumée et de chaleur"],
        ["Temp. d'activation au niveau du cluster", "180 ± 10°C (courant d'activation DC ≥700 mA)"],
        ["Délai / Décharge au niveau du cluster", "Délai ≤5 s · Durée de décharge ≤15 s"],
        ["Concentration au niveau du cluster", "100 g/m³ (couverture de 1,5 m³ par unité)"],
        ["Poids / Taille de l'unité au niveau du cluster", "1,5 kg · Φ76 × 130 mm"],
        ["Durée de vie effective", "10 ans (unités de pack et de cluster)"]
      ]
    }
  },
  caseStudy: {
    eyebrow: "Déploiement éprouvé en Europe",
    title: "Écrêtement des pointes et déplacement de charge en hôtellerie — Pologne",
    desc: "Un hôtel en Pologne faisait face à des factures d'électricité mensuelles élevées en raison d'une demande concentrée pendant les heures de pointe tarifaire. Le déploiement d'un BESS à refroidissement liquide KONJA de 125 kW / 261 kWh a permis l'arbitrage automatisé et l'optimisation de la demande.",
    highlights: [
      "La charge en heures creuses stocke automatiquement l'électricité du réseau à bas coût pendant la nuit.",
      "La décharge aux heures de pointe compense les tarifs élevés pendant les pics d'occupation diurnes et nocturnes.",
      "L'EMS IA intégré gère les plannings de manière dynamique sans intervention manuelle."
    ],
    cta: "Demander une solution similaire"
  },
  inquiry: {
    eyebrow: "Demande de projet B2B",
    title: "Obtenez un devis personnalisé et un dossier technique",
    subtitle: "Indiquez la capacité de votre projet et votre pays cible. Notre équipe de vente technique vous répondra directement avec la fiche technique, le délai de livraison, le prix CIF/DDP et une estimation du retour sur investissement.",
    directTitle: "Contact direct",
    emailLabel: "E-mail professionnel",
    whatsappLabel: "WhatsApp / Direct",
    websiteLabel: "Site officiel",
    commitmentTitle: "Engagement de réponse",
    commitmentText: "Réponse technique initiale sous 12 heures ouvrées (Lun–Sam, UTC+8) incluant le PDF des spécifications du produit et un devis indicatif.",
    form: {
      company: "Nom de l'entreprise *",
      companyPlaceholder: "ex. : SolarTech GmbH",
      country: "Pays / Région *",
      countryPlaceholder: "ex. : Allemagne, Pologne, Italie",
      capacity: "Capacité du projet *",
      capacityOptions: [
        "1 unité (125 kW / 261 kWh)",
        "2–4 unités (522 kWh – 1,04 MWh)",
        "5–10 unités (1,3 – 2,6 MWh)",
        "Utilité / Conteneurisé (> 2,6 MWh)",
        "Distributeur / Échantillon d'essai"
      ],
      email: "E-mail professionnel *",
      emailPlaceholder: "nom@entreprise.com",
      phone: "WhatsApp / Téléphone *",
      phonePlaceholder: "+49 170 1234567",
      message: "Notes sur le projet (Optionnel)",
      messagePlaceholder: "Tension du réseau, site intérieur/extérieur, capacité PV, date de livraison cible...",
      submit: "Soumettre la demande de projet",
      submitting: "Envoi en cours...",
      successTitle: "Demande reçue avec succès",
      successText: "Merci d'avoir contacté KONJA POWER. Notre équipe vous contactera sous peu par e-mail ou WhatsApp.",
      errorTitle: "Échec de l'envoi",
      errorText: "Veuillez vérifier votre connexion ou nous envoyer un e-mail directement à Tim@konjapower.com."
    }
  },
  footer: {
    copyright: "© 2026 KONJA POWER — Shenzhen Konja Green Power Technology Co., Ltd.",
    address: "Room 7018, Derong Bldg, Longgang Avenue, Longgang District, Shenzhen, Chine"
  }
};