export type ToolsLocale = 'en' | 'de' | 'fr' | 'it';

export interface RuleText {
  badge: string;
  summary: string;
  detail: string;
  action: string;
}

export interface ToolsUiStrings {
  bsl: {
    title: string;
    subtitle: string;
    lookForNumber: string;
    mondoNotBsl: string;
    mondoDesc: string;
    checkHeel: string;
    heelDesc: string;
    measureTip: string;
    measureDesc: string;
    mondoLookup: string;
    searchPlaceholder: string;
    allBrands: string;
    brandLabel: string;
    brandCol: string;
    mondoSize: string;
    usMen: string;
    usWomen: string;
    euCol: string;
    typicalBsl: string;
    isoBracket: string;
    applyBtn: string;
    noResults: string;
    varianceNote: string;
    done: string;
  };
  compat: {
    title: string;
    standardsBadge: string;
    intro: string;
    bootLabel: string;
    bootSpec: string;
    bindingLabel: string;
    bindingSpec: string;
    diagnosisLabel: string;
    requiredAction: string;
    tipBold: string;
    tipBody: string;
    bootOptions: Record<string, string>;
    bindingOptions: Record<string, string>;
    rules: Record<string, RuleText>;
  };
  bindingChecker: {
    title: string;
    verifiedSuffix: string;
    selectPlaceholder: string;
    belowMin: string;
    exceedsMax: string;
    optimal: string;
    marginal: string;
    compatibleSoles: string;
    afdLabel: string;
    guideLink: string;
    specsLink: string;
  };
}

export const TOOLS_UI: Record<ToolsLocale, ToolsUiStrings> = {
  en: {
    bsl: {
      title: 'Boot Sole Length (BSL) Finder',
      subtitle: 'Find your 3-digit millimeter boot length or search by brand & Mondo size',
      lookForNumber: 'Stamped on heel lug: e.g. 305 mm',
      mondoNotBsl: 'Mondo ≠ BSL:',
      mondoDesc: '26.5 is your internal foot size (cm), NOT your outer sole length.',
      checkHeel: 'Check the Heel Lug:',
      heelDesc: 'Look for a 3-digit number (210–370 mm) molded into the boot heel.',
      measureTip: 'Measure Flat:',
      measureDesc: 'If worn off, measure from the flat rear heel edge to the front toe edge.',
      mondoLookup: 'Searchable Brand × Mondo BSL Lookup',
      searchPlaceholder: 'Search Mondo, EU, US, or mm...',
      allBrands: 'All Brands',
      brandLabel: 'Brand',
      brandCol: 'Brand / Model',
      mondoSize: 'Mondo',
      usMen: 'US M',
      usWomen: 'US W',
      euCol: 'EU',
      typicalBsl: 'BSL (mm)',
      isoBracket: 'ISO Bracket',
      applyBtn: 'Use',
      noResults: 'No matching boot entries found. Try clearing filters or reading the stamped heel lug.',
      varianceNote: 'Shell lengths vary 4–10 mm across brands for the same Mondo size. Always verify the physical 3-digit stamp on your boot heel before setting bindings.',
      done: 'Done',
    },
    compat: {
      title: 'GripWalk, Alpine & Junior Boot Compatibility Checker',
      standardsBadge: 'ISO 5355 · ISO 23223 · ISO 9523',
      intro: 'Mismatched boot soles and binding Anti-Friction Devices (AFD) cause pre-release or failure to release. Check adult and junior (Type C) combinations below:',
      bootLabel: '1. Your Ski Boot Sole:',
      bootSpec: 'Boot Standard',
      bindingLabel: '2. Your Ski Binding Toe:',
      bindingSpec: 'Binding Standard',
      diagnosisLabel: 'Safety Diagnosis',
      requiredAction: 'Required Action:',
      tipBold: 'How to identify your gear:',
      tipBody: 'Check the rubber sole for a "GripWalk" or "GW" badge, and check the front of the boot or heel lug for "ISO 5355 A" (adult) or "C" (junior). Bindings display "GW", "MNC", "ID", or "C" on the toe housing.',
      bootOptions: {
        gripwalk: 'GripWalk Adult (ISO 23223 A) — Rockered rubber sole',
        alpine: 'Standard Alpine Adult (ISO 5355 A) — Flat plastic sole',
        gripwalk_c: 'GripWalk Junior (ISO 23223 C) — Kids rockered sole',
        alpine_c: 'Junior Alpine (ISO 5355 C) — Kids flat sole',
        touring: 'Touring (ISO 9523) — Deep lugged rubber sole',
        wtr: 'WTR (Walk-to-Ride) — Legacy rockered sole',
      },
      bindingOptions: {
        alpine_only: 'Standard Alpine Only (Fixed ISO 5355 A toe)',
        gripwalk: 'GripWalk Compatible (Marked "GW" / ISO 23223 A)',
        mnc_id: 'Multi-Norm Certified (MNC / Sole.ID adjustable)',
        junior_c: 'Junior / Kids Binding (ISO 5355 C / GW Junior C)',
        pin_tech: 'Pin Tech Touring Binding (Shift, Kingpin, ATK)',
      },
      rules: {
        gripwalk_alpine_only: {
          badge: 'Severe Safety Hazard (Do Not Ski)',
          summary: 'GripWalk soles pinch and fail to release in non-GW alpine bindings.',
          detail: 'Rockered rubber GripWalk soles wedge against fixed-height alpine AFDs, creating excessive friction that prevents lateral release.',
          action: 'DO NOT SKI this combination. Switch to flat ISO 5355 soles or GripWalk/MNC bindings.',
        },
        gripwalk_gripwalk: {
          badge: '100% Compatible (Native GripWalk Match)',
          summary: 'Certified ISO 23223 GripWalk match.',
          detail: 'Binding toe wings and sliding AFD are engineered for the convex rocker profile and rubber friction of GripWalk soles.',
          action: 'Verify forward pressure indicator on the heel piece.',
        },
        gripwalk_mnc_id: {
          badge: 'Compatible (Requires Toe AFD Calibration)',
          summary: 'MNC / Sole.ID bindings accept GripWalk when toe height is raised.',
          detail: 'The adjustable AFD must be calibrated by a technician using a 0.5 mm clearance test card.',
          action: 'Set toe height screw for GripWalk and verify release on a torque bench.',
        },
        gripwalk_pin_tech: {
          badge: 'Incompatible Unless Tech-Insert Equipped',
          summary: 'Standard GripWalk boots lack metal pin sockets.',
          detail: 'Only hybrid GripWalk boots with certified Dynafit-style metal inserts can step into pin bindings.',
          action: 'Verify metal toe inserts or use an alpine/MNC binding.',
        },
        alpine_alpine_only: {
          badge: '100% Compatible & Safe',
          summary: 'Native ISO 5355 Alpine match.',
          detail: 'Flat rigid polyurethane soles match fixed alpine toe cups and AFD pads.',
          action: 'Verify forward pressure indicator before skiing.',
        },
        alpine_gripwalk: {
          badge: '100% Compatible (Backward Compatible)',
          summary: 'GripWalk bindings accept flat ISO 5355 Alpine boots.',
          detail: 'GripWalk-certified bindings safely accommodate flat alpine soles with no manual toe height change.',
          action: 'Verify standard forward pressure on heel piece.',
        },
        alpine_mnc_id: {
          badge: 'Compatible (Requires Toe AFD Adjustment)',
          summary: 'MNC / Sole.ID bindings fit flat alpine boots when lowered.',
          detail: 'Lower the adjustable toe AFD screw until a 0.5 mm card passes with light drag.',
          action: 'Have a certified ski technician verify AFD height.',
        },
        alpine_pin_tech: {
          badge: 'Incompatible (Missing Pin Inserts)',
          summary: 'Standard alpine boots lack steel pin sockets.',
          detail: 'Flat ISO 5355 boots cannot lock into pin touring bindings.',
          action: 'Use alpine/GW/MNC bindings or tech-insert touring boots.',
        },
        alpine_c_junior_c: {
          badge: '100% Compatible (Junior Standard Match)',
          summary: 'Junior ISO 5355 Type C boots match Junior Type C bindings.',
          detail: 'Both boot lugs and binding toe/heel jaws share the narrower Type C children’s geometry.',
          action: 'Verify forward pressure and DIN setting per ISO 11088.',
        },
        gripwalk_c_junior_c: {
          badge: 'Check Junior Binding GW-C Stamp',
          summary: 'Requires a GripWalk Junior (Type C) marked binding.',
          detail: 'Modern Junior GW bindings accept both ISO 5355 C and GripWalk C soles. Older non-GW junior bindings only accept flat ISO 5355 C.',
          action: 'Confirm the "GripWalk" / "GW" mark on the junior binding toe before skiing.',
        },
        junior_c_adult_binding: {
          badge: 'Incompatible (Type C vs Adult Type A)',
          summary: 'Junior Type C boots must NOT be used in Adult-only bindings.',
          detail: 'Type C boot lugs are narrower and thinner than Adult Type A lugs, causing dangerous pre-release or misalignment in adult jaws.',
          action: 'Use a Junior Type C binding or check if the boot is an Adult Type A shell.',
        },
        adult_boot_junior_c: {
          badge: 'Incompatible (Adult Type A vs Junior Type C)',
          summary: 'Adult Type A boots do not fit Junior Type C bindings.',
          detail: 'Adult boot toe/heel lugs exceed Junior Type C binding housing geometry and will jam.',
          action: 'Use an Adult-certified binding (ISO 5355 A / GW A / MNC).',
        },
        touring_alpine_only: {
          badge: 'Incompatible (Extreme Non-Release Hazard)',
          summary: 'ISO 9523 touring soles jam in standard alpine bindings.',
          detail: 'Thick rockered Vibram soles prevent release in fixed alpine toe cups.',
          action: 'Use MNC, Sole.ID, or pin touring bindings.',
        },
        touring_gripwalk: {
          badge: 'Incompatible (Sole Height Mismatch)',
          summary: 'GripWalk bindings are NOT certified for ISO 9523 touring soles.',
          detail: 'Touring soles have thicker toe lugs and deeper tread than GripWalk tolerances allow.',
          action: 'Use an MNC or pin touring binding.',
        },
        touring_mnc_id: {
          badge: 'Compatible with MNC (Workshop Setup)',
          summary: 'MNC / Sole.ID bindings accept ISO 9523 soles when fully raised.',
          detail: 'Must be raised to touring height and mechanically torque-tested.',
          action: 'Have a certified shop calibrate AFD height and torque.',
        },
        touring_pin_tech: {
          badge: '100% Compatible (Native Touring Match)',
          summary: 'Touring boots with tech inserts pair with pin bindings.',
          detail: 'ISO 9523 boots with metal inserts lock securely into pin touring toes.',
          action: 'Verify heel gap (4–5 mm per manufacturer spec).',
        },
        wtr_alpine_only: {
          badge: 'Incompatible (Non-Release Hazard)',
          summary: 'WTR soles do not fit fixed alpine bindings.',
          detail: 'Rockered WTR toe pads jam against fixed alpine AFDs.',
          action: 'Swap to flat alpine pads or use WTR/MNC bindings.',
        },
        wtr_gripwalk: {
          badge: 'Not Formally Certified (Friction Difference)',
          summary: 'WTR and GripWalk have different rocker geometry.',
          detail: 'WTR is an older proprietary standard not certified to ISO 23223.',
          action: 'Swap sole pads or verify mechanical release on a shop bench.',
        },
        wtr_mnc_id: {
          badge: '100% Compatible (Adjustable Toe)',
          summary: 'MNC bindings support WTR soles.',
          detail: 'Adjustable AFD accommodates WTR rocker geometry.',
          action: 'Adjust toe height screw to 0.5 mm clearance.',
        },
        wtr_pin_tech: {
          badge: 'Incompatible Without Tech Fittings',
          summary: 'WTR boots require metal toe inserts for pin bindings.',
          detail: 'Standard WTR soles lack tech sockets.',
          action: 'Check boot for certified metal tech fittings.',
        },
      },
    },
    bindingChecker: {
      title: 'Binding Scale & Sole Compatibility Check',
      verifiedSuffix: 'Verified Models',
      selectPlaceholder: 'Select your ski binding model...',
      belowMin: 'Calculated DIN ({din}) is BELOW this binding’s minimum ({min}). A lighter/junior binding is required.',
      exceedsMax: 'Calculated DIN ({din}) EXCEEDS this binding’s maximum ({max}). A higher-capacity binding is required.',
      optimal: 'Optimal match: DIN {din} sits in the middle sweet spot of the {min}–{max} scale.',
      marginal: 'Compatible: DIN {din} is within {min}–{max}, but near the edge of the spring tension scale.',
      compatibleSoles: 'Soles:',
      afdLabel: 'AFD:',
      guideLink: 'Adjustment Guide',
      specsLink: 'Manufacturer Specs',
    },
  },
  de: {
    bsl: {
      title: 'Sohlenlängen-Finder (BSL)',
      subtitle: '3-stellige Millimeter-Prägung finden oder nach Marke & Mondopoint suchen',
      lookForNumber: 'Fersenprägung: z. B. 305 mm',
      mondoNotBsl: 'Mondo ≠ BSL:',
      mondoDesc: '26,5 ist die Innenschuhlänge (cm), NICHT die äußere Sohlenlänge.',
      checkHeel: 'Fersenbacke prüfen:',
      heelDesc: 'Dreistellige Millimeterzahl (210–370 mm) seitlich an der Ferse ablesen.',
      measureTip: 'Genau messen:',
      measureDesc: 'Falls abgerieben, von der hinteren Fersenkante bis zur vorderen Spitze messen.',
      mondoLookup: 'Marken × Mondopoint BSL-Suche',
      searchPlaceholder: 'Mondo, EU, US oder mm suchen...',
      allBrands: 'Alle Marken',
      brandLabel: 'Marke',
      brandCol: 'Marke / Serie',
      mondoSize: 'Mondo',
      usMen: 'US H',
      usWomen: 'US D',
      euCol: 'EU',
      typicalBsl: 'BSL (mm)',
      isoBracket: 'ISO-Bereich',
      applyBtn: 'Übernehmen',
      noResults: 'Keine passenden Skischuhe gefunden. Bitte Filter zurücksetzen oder Fersenprägung ablesen.',
      varianceNote: 'Schalenlängen variieren je nach Hersteller um 4–10 mm bei gleicher Mondopoint-Größe. Lesen Sie stets die 3-stellige Prägung am Schuh ab.',
      done: 'Fertig',
    },
    compat: {
      title: 'GripWalk-, Alpin- & Jugendsohlen-Kompatibilitätsprüfer',
      standardsBadge: 'ISO 5355 · ISO 23223 · ISO 9523',
      intro: 'Nicht zusammenpassende Schuhsohlen und Bindungs-Gleitplatten (AFD) verursachen Fehlauslösungen oder Blockaden. Prüfen Sie Erwachsenen- und Kinder-Kombinationen (Typ C):',
      bootLabel: '1. Skischuhsohle:',
      bootSpec: 'Schuhnorm',
      bindingLabel: '2. Bindungsvorderbacken:',
      bindingSpec: 'Bindungsnorm',
      diagnosisLabel: 'Sicherheitsdiagnose',
      requiredAction: 'Empfohlene Maßnahme:',
      tipBold: 'So erkennen Sie Ihre Ausrüstung:',
      tipBody: 'Suchen Sie das "GripWalk"- oder "GW"-Symbol auf der Sohle sowie "ISO 5355 A" (Erwachsene) oder "C" (Kinder) an der Ferse. Bindungen tragen "GW", "MNC", "ID" oder "C" am Vorderbacken.',
      bootOptions: {
        gripwalk: 'GripWalk Erwachsene (ISO 23223 A) — Abgerundete Gummisohle',
        alpine: 'Standard Alpin Erwachsene (ISO 5355 A) — Flache Kunststoffsohle',
        gripwalk_c: 'GripWalk Kinder/Jugend (ISO 23223 C) — Kindersohle',
        alpine_c: 'Kinder Alpin (ISO 5355 C) — Flache Kindersohle',
        touring: 'Tourensohle (ISO 9523) — Tiefe Profilsohle',
        wtr: 'WTR (Walk-to-Ride) — Ältere abgerundete Sohle',
      },
      bindingOptions: {
        alpine_only: 'Nur Standard Alpin (Fester ISO 5355 A Vorderbacken)',
        gripwalk: 'GripWalk-kompatibel (Mit "GW" / ISO 23223 A)',
        mnc_id: 'Multi-Norm-zertifiziert (MNC / Sole.ID verstellbar)',
        junior_c: 'Kinder- / Jugendbindung (ISO 5355 C / GW Junior C)',
        pin_tech: 'Pin-Tech-Tourenbindung (Shift, Kingpin, ATK)',
      },
      rules: {
        gripwalk_alpine_only: {
          badge: 'Schwere Sicherheitsgefahr (Nicht fahren)',
          summary: 'GripWalk-Sohlen verklemmen in reinen Alpinbindungen.',
          detail: 'Die abgerundete Gummisohle blockiert an festen Alpin-Gleitplatten und verhindert die seitliche Auslösung.',
          action: 'NICHT FAHREN. Auf flache ISO 5355 Sohlen oder GripWalk-/MNC-Bindungen wechseln.',
        },
        gripwalk_gripwalk: {
          badge: '100% Kompatibel (GripWalk-Norm)',
          summary: 'Zertifizierte ISO 23223 GripWalk-Kombination.',
          detail: 'Vorderbacken und Gleitplatte sind exakt auf das GripWalk-Profil abgestimmt.',
          action: 'Anpressdruck am Fersenautomaten prüfen.',
        },
        gripwalk_mnc_id: {
          badge: 'Kompatibel (AFD-Höhe einstellen)',
          summary: 'MNC-/Sole.ID-Bindungen akzeptieren GripWalk nach Höhenjustierung.',
          detail: 'Die verstellbare Gleitplatte muss in der Fachwerkstatt auf 0,5 mm Spiel eingestellt werden.',
          action: 'Vorderbackenhöhe für GripWalk kalibrieren und Auslösewerte prüfen lassen.',
        },
        gripwalk_pin_tech: {
          badge: 'Inkompatibel ohne Pin-Inserts',
          summary: 'Standard-GripWalk-Schuhe haben keine Metall-Pin-Aufnahmen.',
          detail: 'Nur Hybrid-Schuhe mit zertifizierten Tech-Inserts passen in Pin-Bindungen.',
          action: 'Auf Tech-Inserts prüfen oder Alpin-/MNC-Bindung nutzen.',
        },
        alpine_alpine_only: {
          badge: '100% Kompatibel & Sicher',
          summary: 'Standard-Alpin-Kombination (ISO 5355).',
          detail: 'Flache harte Sohlen passen exakt in klassische Alpin-Vorderbacken.',
          action: 'Anpressdruck vor der Abfahrt kontrollieren.',
        },
        alpine_gripwalk: {
          badge: '100% Kompatibel (Abwärtskompatibel)',
          summary: 'GripWalk-Bindungen nehmen flache ISO 5355 Sohlen sicher auf.',
          detail: 'Keine manuelle Höhenverstellung des Vorderbackens nötig.',
          action: 'Standard-Anpressdruck prüfen.',
        },
        alpine_mnc_id: {
          badge: 'Kompatibel (AFD-Höhe prüfen)',
          summary: 'MNC-Bindungen passen nach Absenkung des Vorderbackens.',
          detail: 'Gleitplatte auf 0,5 mm Spiel absenken.',
          action: 'AFD-Höhe in der Fachwerkstatt prüfen lassen.',
        },
        alpine_pin_tech: {
          badge: 'Inkompatibel (Keine Pin-Inserts)',
          summary: 'Alpinschuhe rasten nicht in Pin-Bindungen ein.',
          detail: 'Es fehlen die metallischen Pin-Aufnahmen an der Schuhspitze.',
          action: 'Alpin-/GW-/MNC-Bindung oder Tourenschuh verwenden.',
        },
        alpine_c_junior_c: {
          badge: '100% Kompatibel (Kindernorm Typ C)',
          summary: 'ISO 5355 Typ C Kinderschuhe passen in Kinderbindungen.',
          detail: 'Schmale Sohlengeometrie und Kinderbindung sind exakt aufeinander abgestimmt.',
          action: 'Anpressdruck und Z-Wert nach ISO 11088 prüfen.',
        },
        gripwalk_c_junior_c: {
          badge: 'GW-C Kennzeichnung prüfen',
          summary: 'Erfordert eine GripWalk-Junior-Bindung (Typ C).',
          detail: 'Moderne GW-Kinderbindungen akzeptieren Typ C und GW-C. Ältere Kinderbindungen nur flache ISO 5355 C.',
          action: 'GW-Symbol auf der Kinderbindung vor Fahrtantritt prüfen.',
        },
        junior_c_adult_binding: {
          badge: 'Inkompatibel (Typ C in Erwachsenenbindung)',
          summary: 'Kinderschuhe (Typ C) gehören NICHT in Erwachsenenbindungen.',
          detail: 'Typ-C-Sohlen sind schmaler und flacher als Typ A und können gefährlich fehlauslösen.',
          action: 'Kinderbindung (Typ C) verwenden.',
        },
        adult_boot_junior_c: {
          badge: 'Inkompatibel (Typ A in Kinderbindung)',
          summary: 'Erwachsenenschuhe passen nicht in Typ-C-Kinderbindungen.',
          detail: 'Erwachsenen-Sohlen sind zu breit und hoch für Kinder-Vorderbacken.',
          action: 'Erwachsenenbindung (ISO 5355 A / GW / MNC) verwenden.',
        },
        touring_alpine_only: {
          badge: 'Inkompatibel (Akute Verletzungsgefahr)',
          summary: 'ISO 9523 Tourensohlen verklemmen in Alpinbindungen.',
          detail: 'Dicke Gummiprofile verhindern die Auslösung.',
          action: 'MNC- oder Pin-Tourenbindung verwenden.',
        },
        touring_gripwalk: {
          badge: 'Inkompatibel (Sohlenhöhe zu groß)',
          summary: 'GripWalk-Bindungen sind NICHT für ISO 9523 zugelassen.',
          detail: 'Tourensohlen überschreiten die GripWalk-Toleranzen.',
          action: 'MNC- oder Pin-Tourenbindung verwenden.',
        },
        touring_mnc_id: {
          badge: 'Kompatibel mit MNC (Werkstatt-Setup)',
          summary: 'MNC-Bindungen nehmen ISO 9523 nach voller Höhenjustierung auf.',
          detail: 'Erfordert maximale AFD-Höhe und Prüfstand-Messung.',
          action: 'In der Fachwerkstatt mechanisch einstellen lassen.',
        },
        touring_pin_tech: {
          badge: '100% Kompatibel (Touren-Standard)',
          summary: 'Tourenschuhe mit Tech-Inserts passen in Pin-Bindungen.',
          detail: 'Direkte mechanische Verbindung für Aufstieg und Abfahrt.',
          action: 'Fersenspalt gemäß Herstellervorgabe (4–5 mm) prüfen.',
        },
        wtr_alpine_only: {
          badge: 'Inkompatibel (Auslöserisiko)',
          summary: 'WTR-Sohlen passen nicht in feste Alpinbindungen.',
          detail: 'Abgerundete WTR-Pads verklemmen im Alpin-Vorderbacken.',
          action: 'Flache Alpin-Pads montieren oder MNC-Bindung nutzen.',
        },
        wtr_gripwalk: {
          badge: 'Nicht offiziell zertifiziert',
          summary: 'WTR und GripWalk haben unterschiedliche Sohlenradien.',
          detail: 'Keine formelle ISO 23223 Freigabe.',
          action: 'Sohlenplatten tauschen oder im Shop prüfen lassen.',
        },
        wtr_mnc_id: {
          badge: '100% Kompatibel (Verstellbare AFD)',
          summary: 'MNC-Bindungen unterstützen WTR-Sohlen.',
          detail: 'Verstellbare Gleitplatte gleicht WTR-Profil aus.',
          action: 'AFD-Höhe auf 0,5 mm Spiel justieren.',
        },
        wtr_pin_tech: {
          badge: 'Inkompatibel ohne Tech-Inserts',
          summary: 'WTR-Schuhe benötigen Metall-Inserts für Pin-Bindungen.',
          detail: 'Ohne Tech-Fittings keine Verriegelung möglich.',
          action: 'Schuh auf Metall-Inserts prüfen.',
        },
      },
    },
    bindingChecker: {
      title: 'Bindungs-Skalen- & Sohlenprüfung',
      verifiedSuffix: 'Geprüfte Modelle',
      selectPlaceholder: 'Skibindungsmodell auswählen...',
      belowMin: 'Berechneter Z-Wert ({din}) liegt UNTER dem Minimum ({min}). Eine leichtere/Kinderbindung ist nötig.',
      exceedsMax: 'Berechneter Z-Wert ({din}) ÜBERSCHREITET das Maximum ({max}). Eine stärkere Bindung ist nötig.',
      optimal: 'Optimaler Bereich: Z-Wert {din} liegt mittig im optimalen Federbereich ({min}–{max}).',
      marginal: 'Kompatibel: Z-Wert {din} liegt innerhalb {min}–{max}, jedoch am Rand der Skala.',
      compatibleSoles: 'Sohlen:',
      afdLabel: 'AFD:',
      guideLink: 'Einstellungsanleitung',
      specsLink: 'Herstellerdaten',
    },
  },
  fr: {
    bsl: {
      title: 'Calculateur de Longueur de Semelle (BSL)',
      subtitle: 'Repérez le nombre à 3 chiffres en mm ou cherchez par marque et taille Mondopoint',
      lookForNumber: 'Gravé sur le talon : ex. 305 mm',
      mondoNotBsl: 'Mondo ≠ BSL :',
      mondoDesc: '26.5 est votre pointure interne (cm), PAS la longueur extérieure de la coque.',
      checkHeel: 'Vérifier le talon :',
      heelDesc: 'Cherchez un nombre à 3 chiffres (210–370 mm) moulé sur le côté du talon.',
      measureTip: 'Mesurer à plat :',
      measureDesc: 'Si effacé, mesurez du bord arrière du talon à l’extrémité avant de la semelle.',
      mondoLookup: 'Recherche Marque × Mondopoint (BSL)',
      searchPlaceholder: 'Chercher Mondo, EU, US ou mm...',
      allBrands: 'Toutes les marques',
      brandLabel: 'Marque',
      brandCol: 'Marque / Série',
      mondoSize: 'Mondo',
      usMen: 'US H',
      usWomen: 'US F',
      euCol: 'EU',
      typicalBsl: 'BSL (mm)',
      isoBracket: 'Plage ISO',
      applyBtn: 'Utiliser',
      noResults: 'Aucune chaussure trouvée. Réinitialisez le filtre ou lisez le talon.',
      varianceNote: 'La longueur de coque varie de 4 à 10 mm selon la marque pour une même taille Mondopoint. Vérifiez toujours le marquage gravé sur le talon.',
      done: 'Fermer',
    },
    compat: {
      title: 'Vérificateur de Compatibilité GripWalk, Alpin & Junior',
      standardsBadge: 'ISO 5355 · ISO 23223 · ISO 9523',
      intro: 'Une incompatibilité entre semelle et plaque antifriction (AFD) provoque un déclenchement intempestif ou un blocage. Vérifiez les combinaisons adulte et junior (Type C) :',
      bootLabel: '1. Semelle de chaussure :',
      bootSpec: 'Norme chaussure',
      bindingLabel: '2. Butée de fixation :',
      bindingSpec: 'Norme fixation',
      diagnosisLabel: 'Diagnostic Sécurité',
      requiredAction: 'Action requise :',
      tipBold: 'Identifier votre matériel :',
      tipBody: 'Repérez le logo « GripWalk » ou « GW » sur la semelle, et « ISO 5355 A » (adulte) ou « C » (junior) au talon. Les fixations affichent « GW », « MNC », « ID » ou « C » sur la butée avant.',
      bootOptions: {
        gripwalk: 'GripWalk Adulte (ISO 23223 A) — Semelle caoutchouc incurvée',
        alpine: 'Alpin Standard Adulte (ISO 5355 A) — Semelle plastique plate',
        gripwalk_c: 'GripWalk Junior (ISO 23223 C) — Semelle enfant incurvée',
        alpine_c: 'Alpin Junior (ISO 5355 C) — Semelle enfant plate',
        touring: 'Randonnée (ISO 9523) — Semelle Vibram crantée',
        wtr: 'WTR (Walk-to-Ride) — Ancienne semelle incurvée',
      },
      bindingOptions: {
        alpine_only: 'Alpin Standard Uniquement (Butée fixe ISO 5355 A)',
        gripwalk: 'Compatible GripWalk (Marquée « GW » / ISO 23223 A)',
        mnc_id: 'Multi-Normes (MNC / Sole.ID réglable)',
        junior_c: 'Fixation Junior / Enfant (ISO 5355 C / GW Junior C)',
        pin_tech: 'Fixation Randonnée à Inserts (Shift, Kingpin, ATK)',
      },
      rules: {
        gripwalk_alpine_only: {
          badge: 'Danger Grave (Ne Pas Skier)',
          summary: 'Les semelles GripWalk se coincent dans les fixations alpines classiques.',
          detail: 'La semelle caoutchouc incurvée bloque contre la plaque AFD fixe et empêche le déchaussage latéral.',
          action: 'NE SKIEZ PAS cette configuration. Passez en semelles plates ISO 5355 ou fixations GripWalk/MNC.',
        },
        gripwalk_gripwalk: {
          badge: '100% Compatible (Standard GripWalk)',
          summary: 'Correspondance certifiée ISO 23223 GripWalk.',
          detail: 'La butée avant et la plaque AFD sont calibrées pour le profil incurvé GripWalk.',
          action: 'Vérifiez la compression (pression avant) sur la talonnière.',
        },
        gripwalk_mnc_id: {
          badge: 'Compatible (Réglage AFD Requis)',
          summary: 'Les fixations MNC / Sole.ID acceptent GripWalk après réglage de hauteur.',
          detail: 'Un technicien doit calibrer la vis de hauteur AFD à 0,5 mm.',
          action: 'Faites régler la hauteur de butée et tester le déclenchement.',
        },
        gripwalk_pin_tech: {
          badge: 'Incompatible Sans Inserts Tech',
          summary: 'Les chaussures GripWalk classiques n’ont pas d’inserts métalliques.',
          detail: 'Seules les chaussures hybrides avec inserts certifiés s’enclenchent dans des pins.',
          action: 'Vérifiez la présence d’inserts ou utilisez une fixation MNC/GW.',
        },
        alpine_alpine_only: {
          badge: '100% Compatible & Sûr',
          summary: 'Correspondance native ISO 5355 Alpin.',
          detail: 'Les semelles plates rigides s’adaptent parfaitement aux butées alpines.',
          action: 'Vérifiez la pression avant sur la talonnière.',
        },
        alpine_gripwalk: {
          badge: '100% Compatible (Rétrocompatible)',
          summary: 'Les fixations GripWalk acceptent les semelles plates ISO 5355.',
          detail: 'Aucun réglage de hauteur de butée requis.',
          action: 'Vérifiez simplement la pression avant.',
        },
        alpine_mnc_id: {
          badge: 'Compatible (Réglage AFD Requis)',
          summary: 'Les fixations MNC acceptent les semelles plates après abaissement.',
          detail: 'Abaissez la vis de butée pour obtenir un jeu de 0,5 mm.',
          action: 'Faites contrôler la hauteur AFD en atelier.',
        },
        alpine_pin_tech: {
          badge: 'Incompatible (Sans Inserts)',
          summary: 'Les chaussures alpines ne possèdent pas d’inserts à pins.',
          detail: 'Impossible de verrouiller une chaussure alpine dans une fixation à pins.',
          action: 'Utilisez une fixation alpine/GW/MNC.',
        },
        alpine_c_junior_c: {
          badge: '100% Compatible (Norme Junior Type C)',
          summary: 'Chaussures Junior ISO 5355 C compatibles avec fixations Junior C.',
          detail: 'La géométrie étroite Type C correspond exactement aux mâchoires junior.',
          action: 'Vérifiez la pression avant et la valeur DIN ISO 11088.',
        },
        gripwalk_c_junior_c: {
          badge: 'Vérifier Marquage GW-C Junior',
          summary: 'Requiert une fixation Junior marquée GripWalk (Type C).',
          detail: 'Les fixations Junior GW récentes acceptent ISO 5355 C et GW-C. Les anciennes fixations junior n’acceptent que le plat.',
          action: 'Vérifiez le logo « GW » sur la fixation enfant.',
        },
        junior_c_adult_binding: {
          badge: 'Incompatible (Type C sur Fixation Adulte)',
          summary: 'Les chaussures Junior Type C ne vont PAS dans les fixations adultes.',
          detail: 'Les débords Type C sont plus étroits et risquent un déchaussage dangereux.',
          action: 'Utilisez une fixation Junior Type C.',
        },
        adult_boot_junior_c: {
          badge: 'Incompatible (Type A sur Fixation Junior)',
          summary: 'Les chaussures adultes ne rentrent pas dans les fixations Junior C.',
          detail: 'Les débords adultes Type A dépassent les tolérances des fixations junior.',
          action: 'Utilisez une fixation adulte (ISO 5355 A / GW / MNC).',
        },
        touring_alpine_only: {
          badge: 'Incompatible (Risque Critique)',
          summary: 'Les semelles ISO 9523 bloquent dans les fixations alpines.',
          detail: 'Le caoutchouc épais empêche tout déclenchement latéral.',
          action: 'Utilisez une fixation MNC ou à pins.',
        },
        touring_gripwalk: {
          badge: 'Incompatible (Hauteur Excessive)',
          summary: 'Les fixations GripWalk ne sont PAS certifiées ISO 9523.',
          detail: 'Les semelles de randonnée sont trop épaisses pour GripWalk.',
          action: 'Utilisez une fixation MNC ou à pins.',
        },
        touring_mnc_id: {
          badge: 'Compatible MNC (Réglage Atelier)',
          summary: 'Les fixations MNC acceptent ISO 9523 en position haute.',
          detail: 'Nécessite un réglage maximal et un test mécanique sur banc.',
          action: 'Faites régler et tester en magasin spécialisé.',
        },
        touring_pin_tech: {
          badge: '100% Compatible (Randonnée)',
          summary: 'Chaussures de rando à inserts compatibles avec fixations à pins.',
          detail: 'Liaison directe certifiée pour la montée et la descente.',
          action: 'Vérifiez l’espace talon (4–5 mm selon le fabricant).',
        },
        wtr_alpine_only: {
          badge: 'Incompatible (Risque Blocage)',
          summary: 'Les semelles WTR ne sont pas compatibles avec l’alpin fixe.',
          detail: 'Le profil WTR coince sur les plaques AFD fixes.',
          action: 'Montez des semelles plates ou utilisez une fixation MNC.',
        },
        wtr_gripwalk: {
          badge: 'Non Certifié Officiellement',
          summary: 'WTR et GripWalk ont des courbures différentes.',
          detail: 'WTR n’est pas certifié ISO 23223.',
          action: 'Faites vérifier la valeur de déclenchement sur banc.',
        },
        wtr_mnc_id: {
          badge: '100% Compatible (Butée Réglable)',
          summary: 'Les fixations MNC supportent les semelles WTR.',
          detail: 'La plaque AFD réglable s’adapte au profil WTR.',
          action: 'Réglez la hauteur de butée à 0,5 mm.',
        },
        wtr_pin_tech: {
          badge: 'Incompatible Sans Inserts',
          summary: 'Les chaussures WTR sans inserts ne vont pas sur fixations à pins.',
          detail: 'Inserts métalliques indispensables à l’avant.',
          action: 'Vérifiez la présence d’inserts tech.',
        },
      },
    },
    bindingChecker: {
      title: 'Vérification Plage DIN & Semelle',
      verifiedSuffix: 'Modèles vérifiés',
      selectPlaceholder: 'Sélectionnez votre modèle de fixation...',
      belowMin: 'Le DIN calculé ({din}) est INFÉRIEUR au minimum ({min}). Une fixation plus légère/junior est requise.',
      exceedsMax: 'Le DIN calculé ({din}) DÉPASSE le maximum ({max}). Une fixation plus puissante est requise.',
      optimal: 'Accord optimal : le DIN {din} se situe au cœur de la plage {min}–{max}.',
      marginal: 'Compatible : le DIN {din} est dans la plage {min}–{max}, mais proche d’une extrémité.',
      compatibleSoles: 'Semelles :',
      afdLabel: 'AFD :',
      guideLink: 'Guide de réglage',
      specsLink: 'Fiche fabricant',
    },
  },
  it: {
    bsl: {
      title: 'Trova Lunghezza Scafo (BSL)',
      subtitle: 'Individua il numero a 3 cifre in mm o cerca per marca e taglia Mondopoint',
      lookForNumber: 'Inciso sul tacco: es. 305 mm',
      mondoNotBsl: 'Mondo ≠ BSL:',
      mondoDesc: '26.5 è la misura interna del piede (cm), NON la lunghezza esterna dello scafo.',
      checkHeel: 'Controlla il tallone:',
      heelDesc: 'Cerca il numero a 3 cifre (210–370 mm) inciso lateralmente sul tacco.',
      measureTip: 'Misura da punta a coda:',
      measureDesc: 'Se abraso, misura dal bordo posteriore del tacco alla punta anteriore.',
      mondoLookup: 'Ricerca Marca × Mondopoint (BSL)',
      searchPlaceholder: 'Cerca Mondo, EU, US o mm...',
      allBrands: 'Tutte le marche',
      brandLabel: 'Marca',
      brandCol: 'Marca / Serie',
      mondoSize: 'Mondo',
      usMen: 'US U',
      usWomen: 'US D',
      euCol: 'EU',
      typicalBsl: 'BSL (mm)',
      isoBracket: 'Fascia ISO',
      applyBtn: 'Usa',
      noResults: 'Nessuno scarpone trovato. Azzera i filtri o leggi il tacco.',
      varianceNote: 'La lunghezza dello scafo varia di 4–10 mm tra marche diverse a parità di Mondopoint. Verifica sempre il numero inciso sul tacco.',
      done: 'Chiudi',
    },
    compat: {
      title: 'Verifica Compatibilità GripWalk, Alpino e Junior',
      standardsBadge: 'ISO 5355 · ISO 23223 · ISO 9523',
      intro: 'Suole e piastre AFD incompatibili causano sganci intempestivi o mancato rilascio. Verifica le combinazioni adulto e junior (Tipo C):',
      bootLabel: '1. Suola Scarpone:',
      bootSpec: 'Norma Scarpone',
      bindingLabel: '2. Puntale Attacco:',
      bindingSpec: 'Norma Attacco',
      diagnosisLabel: 'Diagnosi Sicurezza',
      requiredAction: 'Azione Richiesta:',
      tipBold: 'Come identificare l’attrezzatura:',
      tipBody: 'Cerca il marchio "GripWalk" o "GW" sulla suola in gomma e "ISO 5355 A" (adulto) o "C" (junior) sul tacco. Gli attacchi riportano "GW", "MNC", "ID" o "C" sul puntale.',
      bootOptions: {
        gripwalk: 'GripWalk Adulto (ISO 23223 A) — Suola in gomma rocker',
        alpine: 'Alpino Standard Adulto (ISO 5355 A) — Suola piatta rigida',
        gripwalk_c: 'GripWalk Junior (ISO 23223 C) — Suola bimbo rocker',
        alpine_c: 'Alpino Junior (ISO 5355 C) — Suola bimbo piatta',
        touring: 'Scialpinismo (ISO 9523) — Suola scolpita Vibram',
        wtr: 'WTR (Walk-to-Ride) — Suola rocker precedente',
      },
      bindingOptions: {
        alpine_only: 'Solo Alpino Standard (Puntale fisso ISO 5355 A)',
        gripwalk: 'Compatibile GripWalk (Marchio "GW" / ISO 23223 A)',
        mnc_id: 'Multi-Norma (MNC / Sole.ID regolabile)',
        junior_c: 'Attacco Junior / Bimbo (ISO 5355 C / GW Junior C)',
        pin_tech: 'Attacchino Pin Tech (Shift, Kingpin, ATK)',
      },
      rules: {
        gripwalk_alpine_only: {
          badge: 'Grave Pericolo (Non Sciare)',
          summary: 'Le suole GripWalk si bloccano negli attacchi alpini non-GW.',
          detail: 'La gomma rocker preme contro la piastra AFD fissa impedendo lo sgancio laterale.',
          action: 'NON SCIARE questa combinazione. Passa a suole piatte ISO 5355 o attacchi GW/MNC.',
        },
        gripwalk_gripwalk: {
          badge: '100% Compatibile (Standard GripWalk)',
          summary: 'Abbinamento certificato ISO 23223 GripWalk.',
          detail: 'Puntale e piastra AFD sono progettati per la curvatura GripWalk.',
          action: 'Verifica la spinta anteriore sulla talloniera.',
        },
        gripwalk_mnc_id: {
          badge: 'Compatibile (Regolazione AFD Richiesta)',
          summary: 'Gli attacchi MNC / Sole.ID accettano GripWalk regolando l’altezza.',
          detail: 'La vite AFD del puntale va calibrata con spessimetro da 0,5 mm.',
          action: 'Fai regolare e testare lo sgancio in laboratorio.',
        },
        gripwalk_pin_tech: {
          badge: 'Incompatibile Senza Inserti Tech',
          summary: 'Gli scarponi GripWalk standard non hanno boccole metalliche.',
          detail: 'Solo gli scarponi ibridi con inserti Dynafit si agganciano ai pin.',
          action: 'Verifica gli inserti o usa un attacco GW/MNC.',
        },
        alpine_alpine_only: {
          badge: '100% Compatibile e Sicuro',
          summary: 'Abbinamento nativo ISO 5355 Alpino.',
          detail: 'Le suole piatte rigide lavorano perfettamente con i puntali alpini.',
          action: 'Controlla la spinta anteriore prima di sciare.',
        },
        alpine_gripwalk: {
          badge: '100% Compatibile (Retrocompatibile)',
          summary: 'Gli attacchi GripWalk accettano suole piatte ISO 5355.',
          detail: 'Nessuna regolazione manuale del puntale necessaria.',
          action: 'Verifica la normale spinta anteriore.',
        },
        alpine_mnc_id: {
          badge: 'Compatibile (Regolazione AFD Richiesta)',
          summary: 'Gli attacchi MNC accettano suole piatte abbassando il puntale.',
          detail: 'Abbassa la vite AFD fino a lasciare 0,5 mm di gioco.',
          action: 'Fai verificare l’altezza AFD da un tecnico.',
        },
        alpine_pin_tech: {
          badge: 'Incompatibile (Senza Inserti Pin)',
          summary: 'Gli scarponi alpini non hanno boccole per i pin.',
          detail: 'Impossibile agganciare scarponi alpini sugli attacchini.',
          action: 'Usa attacchi alpini/GW/MNC.',
        },
        alpine_c_junior_c: {
          badge: '100% Compatibile (Norma Junior Tipo C)',
          summary: 'Scarponi Junior ISO 5355 C compatibili con attacchi Junior C.',
          detail: 'Geometria stretta Tipo C specifica per bambini.',
          action: 'Verifica spinta anteriore e DIN ISO 11088.',
        },
        gripwalk_c_junior_c: {
          badge: 'Verifica Marchio GW-C Junior',
          summary: 'Richiede un attacco Junior marcato GripWalk (Tipo C).',
          detail: 'I nuovi attacchi junior GW accettano ISO 5355 C e GW-C; i vecchi solo suole piatte.',
          action: 'Controlla il marchio "GW" sull’attacco junior.',
        },
        junior_c_adult_binding: {
          badge: 'Incompatibile (Tipo C su Attacco Adulto)',
          summary: 'Scarponi Junior Tipo C NON vanno usati su attacchi adulto.',
          detail: 'La punta Tipo C è più stretta della Tipo A e causa sganci pericolosi.',
          action: 'Usa un attacco Junior Tipo C.',
        },
        adult_boot_junior_c: {
          badge: 'Incompatibile (Tipo A su Attacco Junior)',
          summary: 'Scarponi adulto non entrano negli attacchi Junior C.',
          detail: 'Le dimensioni Tipo A superano la sede Junior Tipo C.',
          action: 'Usa un attacco adulto (ISO 5355 A / GW / MNC).',
        },
        touring_alpine_only: {
          badge: 'Incompatibile (Rischio Blocco)',
          summary: 'Le suole ISO 9523 si bloccano negli attacchi alpini.',
          detail: 'La suola Vibram spessa impedisce lo sgancio.',
          action: 'Usa attacchi MNC o pin tech.',
        },
        touring_gripwalk: {
          badge: 'Incompatibile (Altezza Eccessiva)',
          summary: 'Gli attacchi GripWalk NON sono certificati ISO 9523.',
          detail: 'Le suole da scialpinismo superano le tolleranze GripWalk.',
          action: 'Usa attacchi MNC o pin tech.',
        },
        touring_mnc_id: {
          badge: 'Compatibile MNC (Setup Laboratorio)',
          summary: 'Gli attacchi MNC accettano ISO 9523 alla massima altezza.',
          detail: 'Richiede regolazione e test dinamometrico in laboratorio.',
          action: 'Fai tarare l’attacco da un tecnico certificato.',
        },
        touring_pin_tech: {
          badge: '100% Compatibile (Scialpinismo)',
          summary: 'Scarponi da scialpinismo con inserti compatibili con attacchini.',
          detail: 'Collegamento meccanico nativo per salita e discesa.',
          action: 'Verifica la distanza tallone (4–5 mm).',
        },
        wtr_alpine_only: {
          badge: 'Incompatibile (Rischio Blocco)',
          summary: 'Le suole WTR non sono adatte agli attacchi alpini fissi.',
          detail: 'Il profilo rocker WTR interferisce con la piastra AFD fissa.',
          action: 'Usa suole piatte o attacchi MNC.',
        },
        wtr_gripwalk: {
          badge: 'Non Certificato Ufficialmente',
          summary: 'WTR e GripWalk hanno raggiatura diversa.',
          detail: 'WTR non è certificato ISO 23223.',
          action: 'Fai verificare lo sgancio su banco prova.',
        },
        wtr_mnc_id: {
          badge: '100% Compatibile (Puntale Regolabile)',
          summary: 'Gli attacchi MNC supportano le suole WTR.',
          detail: 'La piastra AFD regolabile compensa il profilo WTR.',
          action: 'Regola la vite AFD a 0,5 mm.',
        },
        wtr_pin_tech: {
          badge: 'Incompatibile Senza Inserti',
          summary: 'Gli scarponi WTR senza boccole non agganciano i pin.',
          detail: 'Servono inserti metallici certificati.',
          action: 'Verifica la presenza di inserti tech.',
        },
      },
    },
    bindingChecker: {
      title: 'Verifica Scala DIN e Suole Attacco',
      verifiedSuffix: 'Modelli Verificati',
      selectPlaceholder: 'Seleziona il modello di attacco...',
      belowMin: 'Il DIN calcolato ({din}) è INFERIORE al minimo ({min}). Serve un attacco più leggero/junior.',
      exceedsMax: 'Il DIN calcolato ({din}) SUPERA il massimo ({max}). Serve un attacco con scala superiore.',
      optimal: 'Abbinamento ottimale: DIN {din} al centro della scala {min}–{max}.',
      marginal: 'Compatibile: DIN {din} nel range {min}–{max}, ma vicino al limite della molla.',
      compatibleSoles: 'Suole:',
      afdLabel: 'AFD:',
      guideLink: 'Guida Regolazione',
      specsLink: 'Specifiche Produttore',
    },
  },
};

export function getToolsUi(lang?: string): ToolsUiStrings {
  if (lang === 'de' || lang === 'fr' || lang === 'it') {
    return TOOLS_UI[lang];
  }
  return TOOLS_UI.en;
}
