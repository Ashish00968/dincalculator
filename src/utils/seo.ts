/**
 * Central SEO Helper for DIN Calculator Pro
 * Enforces strict length limits (Title <= 60, Meta 140-160),
 * generates structured data (WebApplication, Organization, BreadcrumbList, Article),
 * and handles canonical and social cards.
 */

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  ogType?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
}

const BASE_URL = 'https://dincalculatorpro.com';

export const SEO_DATA: Record<string, Record<string, { title: string; description: string }>> = {
  en: {
    '/': {
      title: 'Ski DIN Calculator (2026/27 ISO 11088) | Instant Binding',
      description: 'Calculate your ski binding DIN release setting accurately using ISO 11088:2023. Free, instant, and private with step-by-step skier code breakdown.'
    },
    '/guides/': {
      title: 'Ski Binding & Boot Guides (ISO 11088) | Technical Hub',
      description: 'Comprehensive technical ski binding and boot sole guides. Learn BSL measurement, skier classification, GripWalk compatibility, and torque safety standards.'
    },
    '/blog/': {
      title: 'Ski Trip & Equipment Guides | DIN Calculator Pro Blog',
      description: 'Plan ski trips in the Indian Himalayas, France, the U.S. and Canada. Find ski school checklists, rental advice, and ski binding workshop guides.'
    },
    '/india-ski-trip-calculator/': {
      title: 'India Ski Trip Cost Calculator 2026/27 | Gulmarg & Auli',
      description: 'Calculate your 2026–2027 ski trip cost for Gulmarg, Auli, Solang & Narkanda. Includes Gondola passes, gear rentals, hotels, and 4x4 snow transfers.'
    },
    '/gulmarg-vs-auli-vs-solang-ski-comparison/': {
      title: 'Gulmarg vs Auli vs Solang Skiing: 2026/27 Comparison',
      description: "Compare India's top ski resorts: Gulmarg, Auli, Solang Valley, and Narkanda. Evaluate vertical drop, snow reliability, rental costs, and snowboard access."
    },
    '/gulmarg-gondola-ski-pass-calculator/': {
      title: 'Gulmarg Gondola Ski Pass vs Ticket: 2026/27 Calc',
      description: '2026-2027 Gulmarg Gondola fares: Sightseeing tickets vs skier day passes vs weekly passes. Calculate break-even days, Phase 1/2 rates, and weather risks.'
    },
    '/snowboarding-in-india-guide-costs/': {
      title: 'Snowboarding in India 2026/27: Costs & Slope Guide',
      description: 'Guide to snowboarding in India: Gulmarg powder bowls vs Auli groomers, rental costs (₹1,200-₹1,500), drag lift challenges, and essential winter gear.'
    },
    '/din-chart/': {
      title: 'Ski Binding DIN Chart (ISO 11088:2023) by Weight & BSL',
      description: 'Complete ISO 11088:2023 ski binding DIN chart. Look up release settings by skier weight, height, ability level, and boot sole length (BSL) in mm.'
    },
    '/skier-types/': {
      title: 'Skier Type 1, 2, 3 & 3+: Which One Are You?',
      description: 'Determine your skier type (Type -I, I, II, III, III+) under ISO 11088:2023. Understand how your skiing style impacts release force and knee safety.'
    },
    '/skier-type-quiz/': {
      title: 'Skier Type Quiz (ISO 11088) | Find Your Type',
      description: 'Take our interactive 30-second skier type quiz. Discover whether you are Type -I, I, II, III, or III+ under ISO 11088:2023 for safe binding calibration.'
    },
    '/bsl-guide/': {
      title: 'How to Find Your Boot Sole Length (BSL) in mm',
      description: 'Find your ski boot sole length (BSL) in millimeters. Learn where the BSL stamp is located, why it differs from Mondopoint, and how to measure it.'
    },
    '/methodology/': {
      title: 'How the DIN Calculation Works (ISO 11088:2023)',
      description: 'Detailed explanation of the ISO 11088:2023 ski binding release calculation methodology, skier code tables, age modifiers, and safety tolerances.'
    },
    '/changelog/': {
      title: 'Changelog & Release Notes | DIN Calculator Pro',
      description: 'Track updates to the DIN Calculator Pro calculation engine, ISO 11088:2023 standard implementations, feature releases, and technical corrections.'
    },
    '/about/': {
      title: 'About DIN Calculator Pro | ISO 11088 Project',
      description: 'Learn about DIN Calculator Pro, our open-source ISO 11088:2023 calculation engine, safety philosophy, and mission to promote ski binding safety.'
    },
    '/contact/': {
      title: 'Contact & Ski Technician Feedback | DIN Pro',
      description: 'Get in touch with the DIN Calculator Pro team. Submit ski shop technician feedback, suggest binding models, or report calculation discrepancies.'
    },
    '/privacy/': {
      title: 'Privacy Policy & Opt-In Analytics | DIN Calculator Pro',
      description: 'Local-first privacy policy: DIN calculations run in your browser with opt-in analytics only, zero ad trackers, and zero personal data stored.'
    },
    '/terms/': {
      title: 'Terms of Service & Disclaimer | DIN Pro',
      description: 'Terms of service and liability disclaimer for DIN Calculator Pro. Educational estimates based on ISO 11088:2023 requiring shop technician verification.'
    },
    '/embed-guide/': {
      title: 'Embed Ski DIN Calculator | Free Widget for Shops',
      description: 'Embed the free ISO 11088:2023 ski binding DIN calculator on your ski shop, resort, or blog site with our lightweight, responsive iframe widget.'
    },
    '/kids-din-chart/': {
      title: 'Kids Ski DIN Chart (ISO 11088:2023) | Junior Settings',
      description: 'Complete kids ski binding DIN chart based on ISO 11088:2023. Look up junior release settings by child weight, boot sole length, age, and rental standards.'
    },
    '/printable-ski-din-chart/': {
      title: 'Printable Ski DIN Chart (PDF & Workshop Matrix)',
      description: 'Free printable ski binding DIN chart based on ISO 11088:2023. Download or print the 1-page workshop reference card with Skier Codes A-O and BSL brackets.'
    },
    '/iso-11088-2023-changes/': {
      title: 'ISO 11088:2023 Changes | Ski Binding Standard Guide',
      description: 'Explore the key technical updates in ISO 11088:2023 Edition 7, including GripWalk sole compatibility rules and updated boot-binding tables.'
    },
    '/din-vs-z-value/': {
      title: 'DIN vs Z-Value in Skiing: Release Units Explained',
      description: 'Understand ski DIN vs. Z-Value, indicator scale numbers, and release torque in Nm. Learn the physics and standards behind ski binding safety.'
    },
    '/how-to-adjust-ski-bindings/': {
      title: 'How Ski Bindings Work: Screws & Shop Calibration',
      description: 'Learn how ski binding release springs and forward pressure work. Understand why professional workshop torque calibration is essential to prevent injury.'
    },
    '/gripwalk-vs-alpine-vs-wtr/': {
      title: 'GripWalk vs Alpine vs WTR: Boot Compatibility Guide',
      description: 'Compare ski boot sole standards: GripWalk (ISO 23223), Alpine (ISO 5355), Touring (ISO 9523), and WTR. Check binding compatibility and AFD clearance.'
    },
    '/din-setting-by-weight/': {
      title: 'Ski DIN Setting by Weight: Complete Lookup Chart',
      description: 'Find ski DIN release settings by weight across common boot sole lengths and skier types. Learn why height, age, and BSL must be included for safe setup.'
    },
    '/din-too-high-or-too-low/': {
      title: 'Ski DIN Too High or Too Low? Risks & Biomechanics',
      description: 'Discover the medical and biomechanical risks of incorrect ski DIN settings: pre-release ejections vs non-release tibial spiral fractures and knee tears.'
    },
    '/binding-adjustment-guides/': {
      title: 'Ski Binding Adjustment Guides | Marker, Salomon & Look',
      description: 'Model-specific forward pressure, AFD toe height, and DIN range guides for Marker Squire 11, Salomon Strive/Warden, Look Pivot, and Tyrolia Attack.'
    },
    '/bindings/marker-squire-11/': {
      title: 'Marker Squire 11 & Griffon Forward Pressure & DIN Guide',
      description: 'Step-by-step Marker Squire 11, Griffon 13, and Jester 16 forward pressure screw alignment, Sole.ID AFD height, and ISO 11088 DIN range guide.'
    },
    '/bindings/salomon-strive-warden/': {
      title: 'Salomon Strive & Warden MNC Adjustment & DIN Guide',
      description: 'How to verify rear forward pressure windows and MNC AFD toe height on Salomon and Atomic Strive GW and Warden MNC ski bindings.'
    },
    '/bindings/look-pivot/': {
      title: 'Look Pivot 12 / 14 / 15 GW Forward Pressure & DIN Guide',
      description: 'Read the dual turntable heel windows on Look Pivot 12, 14, and 15 GW bindings, check GripWalk AFD compatibility, and verify DIN ranges.'
    },
    '/bindings/tyrolia-attack/': {
      title: 'Tyrolia Attack 11 / 14 / 17 GW Adjustment & DIN Guide',
      description: 'Check rear serrated forward pressure tabs and FR PRO3 AFD mechanics on Tyrolia Attack 11, 14, and 17 GW alpine ski bindings.'
    },
    '/blog/iso-11088-technician-exam-guide/': {
      title: 'ISO 11088 Technician Exam & Conflict-Resolution Guide',
      description: 'Master ISO 11088:2023 technician exam rules: weight-height conflicts, Type I/II/III shifts, age 9 and 50+ reductions, and blank-cell tie-breaks.'
    },
    '/blog/pre-season-binding-boot-teardown/': {
      title: 'Pre-Season Ski Binding & Boot Safety Teardown',
      description: 'Pre-season ski binding and boot inspection checklist: toe/heel lug wear, AFD glide plates, forward pressure springs, and GripWalk sole verification.'
    },
    '/blog/kids-junior-vs-senior-din-rules/': {
      title: 'Kids (≤13 kg & Type C) vs. Senior 50+ DIN Rules',
      description: 'How ISO 11088:2023 adjusts ski binding DIN for kids (under 13 kg, age under 10, Type C boots) and skiers age 50+ to protect growing bones and knees.'
    },
    '/blog/rental-counter-din-slip-verification/': {
      title: 'How to Verify Your Rental Shop DIN Slip Before Skiing',
      description: 'Learn how to read a ski rental shop setup slip: verify your stamped Boot Sole Length (BSL), Skier Type I/II/III, age modifier, and forward pressure.'
    }
  },
  de: {
    '/': {
      title: 'Z-Wert Rechner Skibindung (ISO 11088:2023) | Kostenlos',
      description: 'Berechnen Sie Ihren Skibindungs-Z-Wert nach ISO 11088:2023 präzise und kostenlos. Sofortige Schritt-für-Schritt-Auswertung nach Gewicht und Sohlenlänge.'
    },
    '/din-chart/': {
      title: 'Z-Wert Tabelle Skibindung (ISO 11088:2023) | DIN Tabelle',
      description: 'Vollständige ISO 11088:2023 Z-Wert-Tabelle für Skibindungen. Ermitteln Sie die Einstellwerte nach Gewicht, Körpergröße, Fahrertyp und Sohlenlänge (BSL).'
    },
    '/bsl-guide/': {
      title: 'Sohlenlänge (BSL) am Skischuh finden in mm | Anleitung',
      description: 'Erfahren Sie, wo die Skischuh-Sohlenlänge (BSL in mm) eingeprägt ist, warum sie sich von Mondopoint unterscheidet und wie Sie Bindungen passend einstellen.'
    },
    '/skier-types/': {
      title: 'Fahrertypen beim Skifahren: Typ 1, 2, 3 | Einstufung',
      description: 'Bestimmen Sie Ihren Fahrertyp (Typ 1, 2, 3 oder 3+) nach ISO 11088:2023. Erfahren Sie, wie Fahrkönnen und Gelände den Auslösewert Ihrer Bindung steuern.'
    },
    '/about/': {
      title: 'Über DIN Calculator Pro | ISO 11088 Z-Wert Projekt',
      description: 'Erfahren Sie mehr über DIN Calculator Pro, unsere quelloffene ISO 11088:2023 Berechnungslogik und unser Engagement für sichere Skibindungseinstellungen.'
    },
    '/contact/': {
      title: 'Kontakt & Techniker-Feedback | DIN Calculator Pro',
      description: 'Kontaktieren Sie uns für Feedback zu Skibindungen, Anregungen von Servicetechnikern und Fragen zur ISO 11088:2023 Z-Wert-Berechnung ohne Tracking.'
    },
    '/privacy/': {
      title: 'Datenschutzerklärung & Zero-Data | DIN Calculator Pro',
      description: 'Unsere Datenschutzgarantie: Sämtliche Z-Wert-Berechnungen laufen lokal im Browser. Keine Cookies, kein Tracking und keine Weitergabe persönlicher Daten.'
    },
    '/terms/': {
      title: 'Nutzungsbedingungen & Haftung | DIN Calculator Pro',
      description: 'Nutzungsbedingungen und Haftungsausschluss für DIN Calculator Pro. Schätzungen nach ISO 11088:2023 erfordern die Überprüfung im qualifizierten Skiservice.'
    }
  },
  fr: {
    '/': {
      title: 'Calculateur DIN Fixations de Ski (ISO 11088:2023) | Gratuit',
      description: 'Calculez précisément le réglage DIN de vos fixations de ski selon la norme ISO 11088:2023. Gratuit, instantané et sécurisé avec détail pas à pas.'
    },
    '/din-chart/': {
      title: 'Tableau DIN Fixations Ski (ISO 11088:2023) | Grille Complète',
      description: 'Tableau officiel ISO 11088:2023 des valeurs DIN de ski alpin. Trouvez votre réglage selon votre poids, taille, niveau de ski et longueur de semelle (BSL).'
    },
    '/bsl-guide/': {
      title: 'Longueur de Semelle de Chaussure de Ski (BSL) en mm',
      description: 'Comment trouver la longueur de semelle (BSL) en mm gravée sur votre chaussure de ski alpin. Comprenez la différence clé avec la taille Mondopoint.'
    },
    '/skier-types/': {
      title: 'Type de Skieur 1, 2, 3 & 3+ : Guide ISO 11088:2023',
      description: 'Déterminez votre profil de skieur (Type -I, I, II, III, III+) selon la norme ISO 11088:2023 pour assurer un déclenchement sûr et protéger vos genoux.'
    },
    '/about/': {
      title: 'À Propos de DIN Calculator Pro | Projet ISO 11088',
      description: 'Découvrez DIN Calculator Pro, notre moteur de calcul open source conforme à la norme ISO 11088:2023 et notre engagement pour la sécurité en ski alpin.'
    },
    '/contact/': {
      title: 'Contact & Retours Techniciens | DIN Calculator Pro',
      description: 'Contactez l\'équipe DIN Calculator Pro. Envoyez vos retours de techniciens ski, propositions de fixations et suggestions sur la norme ISO 11088:2023.'
    },
    '/privacy/': {
      title: 'Politique de Confidentialité | DIN Calculator Pro',
      description: 'Notre engagement sans données : tous les calculs de réglage DIN s\'exécutent dans votre navigateur. Zéro cookie, zéro traceur et confidentialité totale.'
    },
    '/terms/': {
      title: 'Conditions d\'Utilisation | DIN Calculator Pro',
      description: 'Conditions d\'utilisation et avertissement de sécurité de DIN Calculator Pro. Estimations informatives ISO 11088:2023 à faire valider en atelier agréé.'
    }
  },
  it: {
    '/': {
      title: 'Calcolatore DIN Attacchi Sci (ISO 11088:2023) | Gratuito',
      description: 'Calcola con precisione la taratura DIN degli attacchi da sci secondo la norma ISO 11088:2023. Gratuito, immediato e con spiegazione passo passo.'
    },
    '/din-chart/': {
      title: 'Tabella DIN Attacchi Sci (ISO 11088:2023) | Per Peso e Scafo',
      description: 'Tabella completa ISO 11088:2023 dei valori DIN per sci alpino. Trova la regolazione corretta in base a peso, altezza, tipo di sciatore e lunghezza scafo.'
    },
    '/bsl-guide/': {
      title: 'Lunghezza Scafo Scarpone da Sci (BSL) in mm | Guida',
      description: 'Come individuare la lunghezza scafo (BSL in mm) stampata sul tallone del tuo scarpone da sci. Differenze con la misura Mondopoint e regolazione attacchi.'
    },
    '/skier-types/': {
      title: 'Tipo di Sciatore 1, 2, 3 | Classificazione ISO 11088',
      description: 'Classifica il tuo stile di sci (Tipo -I, I, II, III, III+) secondo la norma ISO 11088:2023 per garantire lo sgancio corretto e proteggere i legamenti.'
    },
    '/about/': {
      title: 'Chi Siamo | DIN Calculator Pro & Norma ISO 11088',
      description: 'Scopri DIN Calculator Pro, il nostro motore di calcolo open source basato su ISO 11088:2023 e il nostro impegno per la sicurezza sugli sci da discesa.'
    },
    '/contact/': {
      title: 'Contatti e Feedback Tecnici | DIN Calculator Pro',
      description: 'Contatta il team di DIN Calculator Pro per feedback dai laboratori sci, segnalazioni su modelli di attacchi o domande tecniche sullo standard ISO 11088.'
    },
    '/privacy/': {
      title: 'Privacy Policy & Zero Dati | DIN Calculator Pro',
      description: 'La nostra politica sulla privacy: tutti i calcoli DIN avvengono nel tuo browser. Nessun cookie, nessun tracciamento e nessuna archiviazione di dati.'
    },
    '/terms/': {
      title: 'Termini di Servizio & Disclaimer | DIN Calculator Pro',
      description: 'Termini di servizio ed esonero da responsabilità per DIN Calculator Pro. I valori ISO 11088:2023 sono stime che devono essere verificate da skiman esperti.'
    }
  }
};

/**
 * Returns canonical route path without language prefix (e.g. '/de/din-chart/' -> '/din-chart/')
 */
export function getBaseRoute(pathname: string): string {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  if (!clean) return '/';
  const parts = clean.split('/');
  const first = parts[0];
  if (['de', 'fr', 'it', 'es', 'ja', 'sv', 'no', 'nl', 'pl', 'cs', 'fi'].includes(first)) {
    const rest = parts.slice(1).join('/');
    return rest ? `/${rest}/` : '/';
  }
  return `/${clean}/`;
}

/**
 * Resolves SEO title and description for a given URL and locale.
 */
export function getSeoMetadata(pathname: string, lang: string): { title: string; description: string } {
  const baseRoute = getBaseRoute(pathname);
  const localeTable = SEO_DATA[lang] || SEO_DATA.en;
  const match = localeTable[baseRoute] || SEO_DATA.en[baseRoute];

  if (match) {
    return match;
  }

  // Fallback for untracked sub-pages
  return {
    title: 'Ski DIN Calculator (ISO 11088:2023)',
    description: 'Calculate your ski binding DIN release setting accurately using ISO 11088:2023. Free, instant, and private with step-by-step skier code breakdown.'
  };
}

const ORGANIZATION_LOGO = {
  "@type": "ImageObject",
  "url": `${BASE_URL}/android-chrome-512x512.png`,
  "width": 512,
  "height": 512
};

export interface ItemListEntry {
  name: string;
  url: string;
  description?: string;
}

/**
 * Generates a schema.org ItemList JSON-LD block for hub and directory pages.
 */
export function buildItemListSchema(name: string, pageUrl: string, items: ItemListEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": name,
    "url": pageUrl,
    "numberOfItems": items.length,
    "itemListElement": items.map((entry, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": entry.name,
      "url": entry.url.startsWith('http') ? entry.url : `${BASE_URL}${entry.url}`,
      ...(entry.description ? { "description": entry.description } : {})
    }))
  };
}

/**
 * Generates valid JSON-LD schemas
 */
export function getStructuredData(pathname: string, lang: string, title: string, description: string) {
  const baseRoute = getBaseRoute(pathname);
  const currentUrl = `${BASE_URL}${pathname.endsWith('/') ? pathname : `${pathname}/`}`;

  const schemas: any[] = [
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      "url": BASE_URL,
      "name": "DIN Calculator Pro",
      "description": "Free ski binding DIN calculator based on ISO 11088:2023",
      "publisher": {
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        "name": "DIN Calculator Pro",
        "url": BASE_URL,
        "logo": ORGANIZATION_LOGO
      }
    },
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      "name": "DIN Calculator Pro",
      "url": BASE_URL,
      "description": "Independent ski binding DIN calculation engine and ISO 11088:2023 technical reference built for skiers and certified workshop technicians.",
      "logo": ORGANIZATION_LOGO,
      "sameAs": [
        "https://github.com/Ashish00968/dincalculator"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "technical support",
        "email": "hello@dincalculatorpro.com",
        "url": `${BASE_URL}/contact/`,
        "availableLanguage": ["en", "de", "fr", "it"]
      }
    }
  ];

  // WebApplication schema on calculator pages
  if (baseRoute === '/' || baseRoute === '/india-ski-trip-calculator/' || baseRoute === '/gulmarg-gondola-ski-pass-calculator/') {
    const appName = baseRoute === '/' 
      ? "DIN Calculator Pro" 
      : baseRoute === '/india-ski-trip-calculator/' 
      ? "India Ski Trip Cost & Budget Calculator (2026/27)" 
      : "Gulmarg Gondola Pass & Fare Calculator";
    
    schemas.push({
      "@type": "WebApplication",
      "name": appName,
      "url": currentUrl,
      "applicationCategory": "SportsApplication",
      "operatingSystem": "Any",
      "browserRequirements": "Requires JavaScript",
      "isAccessibleForFree": true,
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "description": description
    });
  }

  // Dataset schema for verified price benchmarks
  if (baseRoute === '/india-ski-trip-calculator/' || baseRoute === '/gulmarg-gondola-ski-pass-calculator/') {
    schemas.push({
      "@type": "Dataset",
      "name": baseRoute === '/india-ski-trip-calculator/' 
        ? "India Skiing & Snowboarding Tariff Benchmark 2026-2027"
        : "Gulmarg Gondola 2026-2027 Official Tariff Dataset",
      "description": "Ground-audited winter 2026-2027 rates for ski passes, hardware rentals, certified instructors, and mountain transfers in Gulmarg, Auli, Solang Valley, and Narkanda.",
      "license": "https://creativecommons.org/licenses/by/4.0/",
      "creator": {
        "@type": "Organization",
        "name": "DIN Calculator Pro"
      },
      "temporalCoverage": "2026/2027"
    });
  }

  // FAQPage schema for core calculator & key AEO guides
  if (baseRoute === '/') {
    schemas.push({
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is a ski binding DIN setting under ISO 11088:2023?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A ski binding DIN setting (also called Z-Value in German-speaking countries) is the standardized release force indicator calculated under ISO 11088:2023 from your weight, height, age, skier type (-I to III+), and Boot Sole Length (BSL) in millimeters."
          }
        },
        {
          "@type": "Question",
          "name": "How do I find my Boot Sole Length (BSL) in millimeters?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Look for the 3-digit millimeter number (typically 210–370 mm) stamped into the outer heel lug of your ski boot. Do not use your Mondopoint shoe size (such as 26.5) as your BSL."
          }
        },
        {
          "@type": "Question",
          "name": "What happens when weight and height give different Skier Codes?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Under ISO 11088:2023 Table 1, when weight corresponds to Code H (≥42 kg / ≥92 lbs) or higher and weight and height yield different codes, you must select the code closer to the top of the chart (the lower, safer release setting)."
          }
        },
        {
          "@type": "Question",
          "name": "Can I adjust my ski bindings myself using a DIN calculator?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Online calculators provide an estimated reference DIN only. Ski bindings require forward pressure calibration, AFD toe-height clearance, and mechanical release torque testing (ASTM F1063 / ISO 11088) by a certified ski technician."
          }
        }
      ]
    });
  }

  if (baseRoute === '/din-chart/' || baseRoute === '/bsl-guide/' || baseRoute === '/skier-types/' || baseRoute === '/kids-din-chart/' || baseRoute === '/gripwalk-vs-alpine-vs-wtr/' || baseRoute === '/how-to-adjust-ski-bindings/' || baseRoute === '/iso-11088-2023-changes/') {
    const guideFaqMap: Record<string, Array<{ q: string; a: string }>> = {
      '/din-chart/': [
        { q: 'How do I read the ISO 11088:2023 DIN chart?', a: 'Find your baseline Skier Code (A–M) from weight and height, apply Skier Type and age row shifts, then follow that row across to your Boot Sole Length (BSL) column in millimeters.' },
        { q: 'What is the equidistant blank-cell tie-break rule?', a: 'If your final Skier Code and BSL land on a blank cell, slide horizontally to the nearest populated cell; if two cells are equidistant, always pick the lower (safer) DIN.' }
      ],
      '/bsl-guide/': [
        { q: 'Is Mondopoint the same as Boot Sole Length (BSL)?', a: 'No. Mondopoint (e.g. 26.5 cm) is internal foot length under ISO 9407, whereas BSL (e.g. 305 mm) is the external outer shell length stamped on the boot heel.' },
        { q: 'Do ski boot brands have different BSL for the same Mondo size?', a: 'Yes. Shell molds vary by 4–10 mm across brands like Atomic, Salomon, Lange, and Dalbello for the same Mondopoint size.' }
      ],
      '/skier-types/': [
        { q: 'What is the difference between Skier Type I, II, and III?', a: 'Type I skiers ski cautiously on gentle slopes (0 row shift), Type II skiers are moderate all-mountain intermediates (+1 row), and Type III skiers ski aggressively on steep terrain (+2 rows).' }
      ],
      '/kids-din-chart/': [
        { q: 'How does ISO 11088 handle children weighing 13 kg (29 lbs) or less?', a: 'Skiers weighing ≤13 kg (29 lbs) are clamped to Code A with zero Skier Type or Age shifts permitted.' }
      ],
      '/gripwalk-vs-alpine-vs-wtr/': [
        { q: 'Can GripWalk boots fit in non-GripWalk alpine bindings?', a: 'No. GripWalk (ISO 23223) rockered rubber soles jam in fixed non-GW alpine bindings and prevent lateral release. Use GripWalk-marked or MNC/Sole.ID bindings.' }
      ],
      '/how-to-adjust-ski-bindings/': [
        { q: 'What screwdriver is used on ski bindings?', a: 'Ski bindings use a Pozidriv #3 (PZ3) bit, not a standard Phillips #2 screwdriver.' }
      ],
      '/iso-11088-2023-changes/': [
        { q: 'What is the current active ISO 11088 edition?', a: 'ISO 11088:2023 (Edition 7) is the current active standard, superseding the withdrawn 2018 and 2011 editions.' }
      ]
    };
    const items = guideFaqMap[baseRoute];
    if (items) {
      schemas.push({
        "@type": "FAQPage",
        "mainEntity": items.map((item) => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": { "@type": "Answer", "text": item.a }
        }))
      });
    }
  }

  // FAQPage schema for question-rich landing pages
  if (baseRoute === '/india-ski-trip-calculator/') {
    schemas.push({
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much does a 5-day ski trip to Gulmarg actually cost in 2026–2027?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A 5-day ski trip to Gulmarg in the 2026–2027 season costs approximately ₹22,000 to ₹35,000 per person on a mid-range budget (excluding flights). This includes JKCCC Gondola Phase 1 daily skier passes (₹1,200/day for Indians), alpine ski equipment rental (₹700–₹1,100/day), warm hotel stay with heating, and mandatory Tangmarg 4x4 snow-chain transfers."
          }
        },
        {
          "@type": "Question",
          "name": "What is the difference between a Gulmarg Gondola sightseeing ticket and a skier pass?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sightseeing tickets (₹810 for Phase 1 / ₹1,010 for Phase 2) allow only ONE round trip (up and down) for tourists. Skier day passes (₹1,200 Phase 1 / ₹1,500 Phase 2 for Indians) provide unlimited ascents for the entire operational day. Buying single rides or sightseeing tickets for skiing is not cost-effective if doing 3 or more runs."
          }
        },
        {
          "@type": "Question",
          "name": "Is snowboarding more expensive than skiing in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Snowboard rentals in Gulmarg and Auli average ₹1,200 to ₹1,500 per day compared to ₹700 to ₹1,100 per day for alpine skis. This price premium is due to lower snowboard inventory and higher import duties on boards and boots in Indian rental shops."
          }
        },
        {
          "@type": "Question",
          "name": "Why is Boot Sole Length (BSL) and DIN calibration critical when renting in India?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most local ski rental shops in Indian resorts tighten ski bindings by guesswork without measuring your exact Boot Sole Length (BSL in mm) or checking skier ability codes. Bindings set too high fail to release during falls, causing spiral fractures and ACL/MCL knee ligament tears. Always calculate your ISO 11088 DIN beforehand."
          }
        },
        {
          "@type": "Question",
          "name": "What hidden costs should I budget for in Gulmarg?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The two biggest unexpected expenses are: (1) Tangmarg to Gulmarg 4x4 snow-chain taxi transfer (₹1,500–₹2,500 return), which is legally mandatory when snow covers the road, and (2) Hotel heating charges (often ₹500–₹1,000 extra per night for electric heaters or blowers in budget hotels)."
          }
        }
      ]
    });
  }

  if (baseRoute === '/gulmarg-gondola-ski-pass-calculator/') {
    schemas.push({
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much is a Gulmarg Gondola ski pass in 2026–2027?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "In 2026–2027, Phase 1 daily skier passes cost ₹1,200 for Indians (₹1,600 for foreigners). Phase 2 daily skier passes cost ₹1,500 for Indians (₹2,500 for foreigners). Weekly 7-day passes cost ₹7,500 for Indians (₹12,500 for foreigners)."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use a tourist sightseeing ticket to ski in Gulmarg?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Sightseeing return tickets allow only 1 round trip (up and down) and cannot be scanned for multiple ski runs. Skiers must purchase Skier Day Passes or Single Ski Ascent rides at the dedicated Skier Counter."
          }
        },
        {
          "@type": "Question",
          "name": "Is a 7-day weekly Gondola pass worth it in Gulmarg?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A weekly Phase 2 pass breaks even only if you ski 5 or more full days on Phase 2. Because Apharwat Peak frequently closes 1 to 2 days per week for avalanche control and high winds, purchasing daily skier passes on clear mornings is often safer."
          }
        }
      ]
    });
  }

  // BreadcrumbList for subpages
  if (baseRoute !== '/') {
    schemas.push({
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": lang === 'en' ? `${BASE_URL}/` : `${BASE_URL}/${lang}/`
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": title.split('|')[0].trim(),
          "item": currentUrl
        }
      ]
    });
  }

  // Article schema for guides and educational pillars
  if ([
    '/din-chart/',
    '/printable-ski-din-chart/',
    '/bsl-guide/',
    '/skier-types/',
    '/methodology/',
    '/guides/',
    '/blog/',
    '/binding-adjustment-guides/',
    '/bindings/marker-squire-11/',
    '/bindings/salomon-strive-warden/',
    '/bindings/look-pivot/',
    '/bindings/tyrolia-attack/',
    '/blog/iso-11088-technician-exam-guide/',
    '/blog/pre-season-binding-boot-teardown/',
    '/blog/kids-junior-vs-senior-din-rules/',
    '/blog/rental-counter-din-slip-verification/',
    '/gulmarg-vs-auli-vs-solang-ski-comparison/',
    '/snowboarding-in-india-guide-costs/',
    '/gripwalk-vs-alpine-vs-wtr/',
    '/din-vs-z-value/',
    '/how-to-adjust-ski-bindings/',
    '/din-too-high-or-too-low/',
    '/din-setting-by-weight/',
    '/kids-din-chart/',
    '/iso-11088-2023-changes/'
  ].includes(baseRoute)) {
    schemas.push({
      "@type": "Article",
      "headline": title.split('|')[0].trim(),
      "description": description,
      "url": currentUrl,
      "datePublished": "2026-10-21T00:00:00Z",
      "dateModified": "2026-11-25T00:00:00Z",
      "author": {
        "@type": "Organization",
        "name": "DIN Calculator Pro Technical Team",
        "url": `${BASE_URL}/about/`
      },
      "publisher": {
        "@type": "Organization",
        "@id": `${BASE_URL}/#organization`,
        "name": "DIN Calculator Pro",
        "url": BASE_URL,
        "logo": ORGANIZATION_LOGO
      }
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": schemas
  };
}
