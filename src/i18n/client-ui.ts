export type CalcLocale = 'en' | 'de' | 'fr' | 'it';

export interface SkierTypeUiCopy {
  title: string;
  desc: string;
  detail: string;
}

export interface CalcUiStrings {
  common: {
    code: string;
    type: string;
    close: string;
    din: string;
    yrs: string;
    kg: string;
    lbs: string;
    cm: string;
    mm: string;
    ft: string;
    in: string;
  };
  calc: {
    weight: string;
    height: string;
    age: string;
    bsl: string;
    results: string;
  };
  form: {
    basic: string;
    advanced: string;
    unitSystemLabel: string;
    unitImperialBadge: string;
    unitMetricBadge: string;
    imperial: string;
    metric: string;
    physicalDimensions: string;
    isoStep: string;
    childModifier: string;
    seniorModifier: string;
    standardAdult: string;
    skierTypeClassification: string;
    typeGuide: string;
    whoThisIsFor: string;
    bslStamped: string;
    bslFinder: string;
    currentValue: string;
    estimateFromShoeSize: string;
    commonPresets: string;
    isoCalibrationNotice: string;
    valWeightRange: string;
    valHeightRange: string;
    valAgeRange: string;
    valBslNotice: string;
  };
  aria: {
    decreaseWeight: string;
    increaseWeight: string;
    decreaseHeight: string;
    increaseHeight: string;
    heightFt: string;
    heightIn: string;
    decreaseAge: string;
    increaseAge: string;
    decreaseBsl: string;
    increaseBsl: string;
  };
  skierType: {
    minusI: SkierTypeUiCopy;
    I: SkierTypeUiCopy;
    II: SkierTypeUiCopy;
    III: SkierTypeUiCopy;
    IIIplus: SkierTypeUiCopy;
  };
  sticky: {
    referenceDin: string;
    seeBreakdown: string;
  };
  footer: {
    disclaimer: string;
    compactAdvisory: string;
  };
  gauge: {
    torqueLabel: string;
  };
  result: {
    exampleBanner: string;
    toastCopied: string;
    toastLinkCopied: string;
    toastShared: string;
    awaitingProfile: string;
    awaitingDesc: string;
    srSummary: string;
    srSummaryUncoded: string;
    finalCode: string;
    bslBracket: string;
    copyCard: string;
    copied: string;
    share: string;
    shareTitle: string;
    shareText: string;
    shareTextUncoded: string;
    printSheet: string;
    calcTrace: string;
    stepperTitle: string;
    stepBaseline: string;
    heightAndWeight: string;
    stepAdjusted: string;
    ageShort: string;
    standardAge: string;
    bslShort: string;
    stepResult: string;
    baselineCode: string;
    baselineDesc: string;
    skierTypeModifier: string;
    skierTypeDesc: string;
    step: string;
    steps: string;
    ageModifier: string;
    ageDesc: string;
    finalCode2: string;
    matrixIntersection: string;
    matrixDesc: string;
    matrixYields: string;
    copyHeader: string;
    copyRefDin: string;
    copyBaselineCode: string;
    copyTypeMod: string;
    copyAgeMod: string;
    copyFinalCode: string;
    copyBslBracket: string;
    copyStandard: string;
    copyNote: string;
    copyUrl: string;
  };
  notes: Record<string, string>;
  family: {
    defaultSkierName: string;
    title: string;
    savedLocally: string;
    manage: string;
    updateActive: string;
    printRoster: string;
    removeSkier: string;
    namePlaceholder: string;
    save: string;
    addSkier: string;
    cancel: string;
    rosterTitle: string;
    rosterDesc: string;
    colName: string;
    colDin: string;
    colCode: string;
    colAbility: string;
    colBsl: string;
    colBody: string;
    rosterNotice: string;
    printTable: string;
  };
  slip: {
    defaultSkier: string;
    title: string;
    skierLabel: string;
    skierPlaceholder: string;
    standardBadge: string;
    refDin: string;
    torqueIndicator: string;
    finalCode: string;
    tableInterval: string;
    ability: string;
    bslLength: string;
    weight: string;
    heightAge: string;
    checklistTitle: string;
    check1: string;
    check2: string;
    check3: string;
    check4: string;
    disclaimer: string;
    copyText: string;
    copied: string;
    printCard: string;
    copyCardTitle: string;
    copySkierTag: string;
    copyRefDin: string;
    copyFinalCode: string;
    copyAbility: string;
    copyBsl: string;
    copyWeight: string;
    copyHeight: string;
    copyAge: string;
    copyChecklistTitle: string;
    copyCheck1: string;
    copyCheck2: string;
    copyCheck3: string;
    copyCheck4: string;
    copyUrl: string;
    copyStandard: string;
  };
  matrix: {
    title: string;
    desc: string;
    skierCode: string;
    bracket: string;
    footnote: string;
    viewCode: string;
    viewWtKg: string;
    viewWtLbs: string;
    viewHtCm: string;
    viewHtFt: string;
    blankCellTitle: string;
  };
}

export const CALC_UI: Record<CalcLocale, CalcUiStrings> = {
  en: {
    common: {
      code: 'Code',
      type: 'Type',
      close: 'Close',
      din: 'DIN',
      yrs: 'yrs',
      kg: 'kg',
      lbs: 'lbs',
      cm: 'cm',
      mm: 'mm',
      ft: 'ft',
      in: 'in',
    },
    calc: {
      weight: 'Weight',
      height: 'Height',
      age: 'Age',
      bsl: 'Boot Sole Length (BSL)',
      results: 'Estimated Reference DIN',
    },
    form: {
      basic: 'Basic',
      advanced: 'Advanced',
      unitSystemLabel: 'Unit system',
      unitImperialBadge: 'LBS / FT (Imperial)',
      unitMetricBadge: 'KG / CM (Metric)',
      imperial: 'Imperial (lbs, ft)',
      metric: 'Metric (kg, cm)',
      physicalDimensions: 'Physical Dimensions',
      isoStep: 'ISO Step 1 & 2',
      childModifier: 'Child (-1 Code Modifier)',
      seniorModifier: 'Senior (-1 Code Modifier)',
      standardAdult: 'Standard adult rating (0 modifier)',
      skierTypeClassification: 'Skier Type Classification',
      typeGuide: 'Type Guide',
      whoThisIsFor: 'Best for:',
      bslStamped: 'Stamped on boot heel in millimeters',
      bslFinder: 'BSL Finder',
      currentValue: 'Current BSL Value',
      estimateFromShoeSize: 'Estimate from Shoe Size',
      commonPresets: 'Common Presets:',
      isoCalibrationNotice: 'ISO 11088 Calibration Notice',
      valWeightRange: 'Weight is outside standard ISO 11088 chart range (10–130 kg / 22–286 lbs). Requires specialized ski shop consultation.',
      valHeightRange: "Height is outside standard ISO 11088 chart range (100–220 cm / 3'3\"–7'2\").",
      valAgeRange: 'Age must be between 3 and 100 years for standard chart calibration.',
      valBslNotice: 'BSL is usually 250–350 mm for adult ski boots (or 200–250 mm for juniors). Check the 3-digit number stamped on your boot heel.',
    },
    aria: {
      decreaseWeight: 'Decrease weight',
      increaseWeight: 'Increase weight',
      decreaseHeight: 'Decrease height',
      increaseHeight: 'Increase height',
      heightFt: 'Height in feet',
      heightIn: 'Height in inches',
      decreaseAge: 'Decrease age',
      increaseAge: 'Increase age',
      decreaseBsl: 'Decrease boot sole length',
      increaseBsl: 'Increase boot sole length',
    },
    skierType: {
      minusI: { title: 'Type -I', desc: 'Extremely Cautious', detail: 'Minimum release tension for beginners' },
      I: { title: 'Type I', desc: 'Cautious / Beginner', detail: 'Green & gentle blue slopes' },
      II: { title: 'Type II', desc: 'Moderate / All-Mountain', detail: 'Standard all-terrain recreational' },
      III: { title: 'Type III', desc: 'Aggressive / Expert', detail: 'High retention for steep & fast lines' },
      IIIplus: { title: 'Type III+', desc: 'Racer / Freeride', detail: 'Extreme competition retention' },
    },
    sticky: {
      referenceDin: 'Reference DIN',
      seeBreakdown: 'See Breakdown →',
    },
    footer: {
      disclaimer: 'Calculates estimated baseline binding release settings in accordance with the international ISO 11088 standard for informational and cross-reference purposes only. Release mechanisms directly affect physical safety. Bindings must be calibrated, adjusted, and mechanically torque-tested on calibrated workshop equipment by a certified ski technician before skiing.',
      compactAdvisory: 'ISO 11088:2023 reference estimate only. Bindings must be adjusted and torque-tested by a certified ski technician before skiing.',
    },
    gauge: {
      torqueLabel: 'ISO 11088 Torque',
    },
    result: {
      exampleBanner: 'Standard example profile loaded (75 kg · 178 cm · 30 yrs · Type II · 305 mm). Adjust parameters to calculate your personal setting.',
      toastCopied: 'Settings card copied to clipboard!',
      toastLinkCopied: 'Shareable calculation link copied to clipboard!',
      toastShared: 'Shared successfully!',
      awaitingProfile: 'Awaiting Skier Profile',
      awaitingDesc: 'Input your weight, height, age, skier type, and boot sole length to compute your ISO 11088 release setting.',
      srSummary: 'Estimated DIN reference setting is {din}, Final Skier Code {code}, Boot Sole Length bracket {bsl}.',
      srSummaryUncoded: 'Estimated DIN reference setting is {din}, Uncoded ISO row (—), Boot Sole Length bracket {bsl}.',
      finalCode: 'Final Code',
      bslBracket: 'BSL Bracket',
      copyCard: 'Copy Card',
      copied: 'Copied!',
      share: 'Share',
      shareTitle: 'My DIN Setting (ISO 11088)',
      shareText: 'My estimated DIN setting is {din} (Code {code}) for boot sole length {bsl}.',
      shareTextUncoded: 'My estimated DIN setting is {din} (Uncoded ISO row) for boot sole length {bsl}.',
      printSheet: 'Print Sheet',
      calcTrace: 'Calculation Trace',
      stepperTitle: 'Calculation Stepper',
      stepBaseline: '01. Baseline',
      heightAndWeight: 'Height & Weight',
      stepAdjusted: '02. Adjusted',
      ageShort: 'Age',
      standardAge: 'Standard age',
      bslShort: 'BSL',
      stepResult: '03. Result',
      baselineCode: 'Baseline Skier Code:',
      baselineDesc: 'Physical dimensions map to',
      skierTypeModifier: 'Skier Type Modifier:',
      skierTypeDesc: 'Applied shift of',
      step: 'Step',
      steps: 'Steps',
      ageModifier: 'Age Modifier:',
      ageDesc: 'Age shift of',
      finalCode2: 'Final',
      matrixIntersection: 'Matrix Intersection:',
      matrixDesc: 'intersected with',
      matrixYields: 'yields',
      copyHeader: '=== DIN Calculator Pro Settings Card ===',
      copyRefDin: 'Estimated Reference DIN',
      copyBaselineCode: 'Baseline Skier Code',
      copyTypeMod: 'Skier Type Modifier',
      copyAgeMod: 'Age Modifier',
      copyFinalCode: 'Final Skier Code',
      copyBslBracket: 'Boot Sole Length Bracket',
      copyStandard: 'Standard: ISO 11088:2023 (Edition 7)',
      copyNote: 'Note: Bindings must be calibrated and tested by a trained ski technician.',
      copyUrl: 'Calculated at: https://dincalculatorpro.com',
    },
    notes: {
      'note.heightLower': 'Height ({heightCm}cm / Code {heightCode}) is lower on the chart than weight ({weightKg}kg / Code {weightCode}). ISO standard mandates using the safer baseline Code {baselineCode}.',
      'note.weightLower': 'Weight ({weightKg}kg / Code {weightCode}) is lower on the chart than height ({heightCm}cm / Code {heightCode}). Used safer baseline Code {baselineCode}.',
      'note.lightSkierCapped': 'For skiers weighing 13 kg (29 lbs) or less, ISO 11088 strictly mandates no skier type or age adjustments.',
      'note.typeMinusI': 'Skier Type -I (Extremely Cautious) adjusts setting 1 row up (-1 code letter).',
      'note.typeMinusINotAllowed': 'Skier Type -I is not permitted for skiers 17 kg (38 lbs) or under.',
      'note.typeII': 'Skier Type II (Moderate) adjusts setting 1 row down (+1 code letter).',
      'note.typeIII': 'Skier Type III (Aggressive) adjusts setting 2 rows down (+2 code letters).',
      'note.typeIIIplus': 'Skier Type III+ (Racer/Extreme) adjusts setting 3 rows down (+3 code letters).',
      'note.ageJunior': 'Junior skier age ({age} yrs) applies a safety adjustment of 1 row up (-1 code letter).',
      'note.ageSenior': 'Skier age 50+ ({age} yrs) applies a safety adjustment of 1 row up (-1 code letter).',
      'note.bslNonStandard': 'BSL of {bslMm}mm falls on a non-standard column for Code {code}; adjusted horizontally to nearest valid ISO setting ({din}).',
      'note.bslNonStandardUncoded': 'BSL of {bslMm}mm falls on a non-standard column for the uncoded ISO row; adjusted horizontally to nearest valid ISO setting ({din}).',
      'note.bslClampedMin': 'Entered BSL ({rawBsl} mm) is below the 200 mm minimum; clamped to {clampedBsl} mm for ISO 11088 lookup.',
      'note.bslClampedMax': 'Entered BSL ({rawBsl} mm) exceeds the 400 mm maximum; clamped to {clampedBsl} mm for ISO 11088 lookup.',
    },
    family: {
      defaultSkierName: 'Skier 1 (Adult)',
      title: 'Family & Group Profiles',
      savedLocally: 'Saved locally in browser ({count} skiers)',
      manage: 'Profiles',
      updateActive: 'Update Active Skier',
      printRoster: 'Print Family Roster',
      removeSkier: 'Remove skier',
      namePlaceholder: 'e.g. Leo (Age 9)',
      save: 'Save',
      addSkier: '+ Add Skier',
      cancel: 'Cancel',
      rosterTitle: 'Family & Group Ski Binding Roster',
      rosterDesc: 'Hand this consolidated specification sheet to your ski rental or tuning counter upon arrival. All settings calculated per ISO 11088:2023 (Edition 7).',
      colName: 'Skier Name',
      colDin: 'Reference DIN',
      colCode: 'Skier Code',
      colAbility: 'Ability',
      colBsl: 'Boot Sole (BSL)',
      colBody: 'Weight / Height',
      rosterNotice: 'Notice: Bindings must be calibrated, adjusted, and mechanically torque-tested on calibrated workshop test benches by certified ski technicians before skiing.',
      printTable: 'Print Roster Table',
    },
    slip: {
      defaultSkier: 'Skier 1',
      title: 'Ski Shop Technician Setup Card',
      skierLabel: 'SKIER:',
      skierPlaceholder: 'Skier Name',
      standardBadge: 'ISO 11088:2023 (Ed. 7)',
      refDin: 'Reference DIN',
      torqueIndicator: 'Torque Indicator',
      finalCode: 'Final Skier Code',
      tableInterval: 'Table 1 Interval',
      ability: 'Ability',
      bslLength: 'BSL Length',
      weight: 'Weight',
      heightAge: 'Height / Age',
      checklistTitle: 'Certified Workshop Mechanical Verification Checklist',
      check1: 'Forward pressure indicator aligned with track scribe mark',
      check2: 'Toe Anti-Friction Device (AFD) clearance checked (0.5 mm business-card test)',
      check3: 'Sole standard verified (ISO 5355 Alpine / ISO 23223 GripWalk)',
      check4: 'Calibrated torque release test completed (ASTM F1063 / ISO 11110)',
      disclaimer: 'Estimated reference value only. Bindings must be calibrated, adjusted, and torque-tested on calibrated diagnostic equipment by a certified ski technician before skiing.',
      copyText: 'Copy Text',
      copied: 'Copied!',
      printCard: 'Print Tech Card',
      copyCardTitle: 'SKI BINDING SETUP CARD (ISO 11088:2023)',
      copySkierTag: 'Skier / Tag',
      copyRefDin: 'Estimated Reference DIN',
      copyFinalCode: 'Final Skier Code',
      copyAbility: 'Skier Ability',
      copyBsl: 'Boot Sole Length (BSL)',
      copyWeight: 'Weight',
      copyHeight: 'Height',
      copyAge: 'Age',
      copyChecklistTitle: 'WORKSHOP CHECKLIST (CERTIFIED TECHNICIAN ONLY):',
      copyCheck1: '[ ] Forward Pressure Indicator Checked',
      copyCheck2: '[ ] AFD Lateral Release Clearance Verified',
      copyCheck3: '[ ] Sole Standard Inspected (ISO 5355 / ISO 23223)',
      copyCheck4: '[ ] Mechanically Torque-Tested (ASTM F1063 / ISO 11110)',
      copyUrl: 'Calculated at: https://dincalculatorpro.com',
      copyStandard: 'Standard: ISO 11088:2023 (Edition 7)',
    },
    matrix: {
      title: 'ISO 11088 Reference Matrix',
      desc: 'Crosshair maps current adjusted skier code and BSL bracket onto standard lookup table.',
      skierCode: 'Skier Code',
      bracket: 'Physical Bracket',
      footnote: 'Standard specification: ISO 11088:2023 Table B.1 (Indicator settings by Skier Code and BSL)',
      viewCode: 'Code',
      viewWtKg: 'Wt (kg)',
      viewWtLbs: 'Wt (lbs)',
      viewHtCm: 'Ht (cm)',
      viewHtFt: 'Ht (ft)',
      blankCellTitle: 'Blank cell: ISO nearest-neighbor rule applies.',
    },
  },
  de: {
    common: {
      code: 'Code',
      type: 'Typ',
      close: 'Schließen',
      din: 'DIN',
      yrs: 'J.',
      kg: 'kg',
      lbs: 'lbs',
      cm: 'cm',
      mm: 'mm',
      ft: 'ft',
      in: 'in',
    },
    calc: {
      weight: 'Gewicht',
      height: 'Größe',
      age: 'Alter',
      bsl: 'Sohlenlänge (BSL)',
      results: 'Ihr empfohlener Z-Wert',
    },
    form: {
      basic: 'Einfach',
      advanced: 'Erweitert',
      unitSystemLabel: 'Einheitensystem',
      unitImperialBadge: 'LBS / FT (Imperial)',
      unitMetricBadge: 'KG / CM (Metrisch)',
      imperial: 'Imperial (lbs, ft)',
      metric: 'Metrisch (kg, cm)',
      physicalDimensions: 'Körpermaße',
      isoStep: 'ISO Schritt 1 & 2',
      childModifier: 'Kind (-1 Code-Modifikator)',
      seniorModifier: 'Senior (-1 Code-Modifikator)',
      standardAdult: 'Standarderwachsener (0 Modifikator)',
      skierTypeClassification: 'Fahrertyp-Einstufung',
      typeGuide: 'Typenleitfaden',
      whoThisIsFor: 'Empfohlen für:',
      bslStamped: 'Eingestanzt am Schuhabsatz in Millimeter',
      bslFinder: 'BSL-Finder',
      currentValue: 'Aktuelle Sohlenlänge',
      estimateFromShoeSize: 'Schätzung aus Schuhgröße',
      commonPresets: 'Typische Werte:',
      isoCalibrationNotice: 'ISO 11088 Kalibrierungshinweis',
      valWeightRange: 'Körpergewicht liegt außerhalb des ISO 11088 Standardbereichs (10–130 kg). Bitte Fachberatung im Skiservice nutzen.',
      valHeightRange: 'Körpergröße liegt außerhalb des ISO 11088 Standardbereichs (100–220 cm).',
      valAgeRange: 'Alter muss für die Standard-Kalibrierung zwischen 3 und 100 Jahren liegen.',
      valBslNotice: 'Die Sohlenlänge (BSL) liegt meist bei 250–350 mm für Erwachsene (200–250 mm für Kinder). Prüfen Sie die 3-stellige Prägung an der Ferse.',
    },
    aria: {
      decreaseWeight: 'Gewicht verringern',
      increaseWeight: 'Gewicht erhöhen',
      decreaseHeight: 'Größe verringern',
      increaseHeight: 'Größe erhöhen',
      heightFt: 'Größe in Fuß',
      heightIn: 'Größe in Zoll',
      decreaseAge: 'Alter verringern',
      increaseAge: 'Alter erhöhen',
      decreaseBsl: 'Sohlenlänge verringern',
      increaseBsl: 'Sohlenlänge erhöhen',
    },
    skierType: {
      minusI: { title: 'Typ -I', desc: 'Äußerst vorsichtig', detail: 'Minimale Auslösespannung für Anfänger' },
      I: { title: 'Typ I', desc: 'Vorsichtig / Anfänger', detail: 'Grüne & sanfte blaue Pisten' },
      II: { title: 'Typ II', desc: 'Moderat / Allgemein', detail: 'Standard Freizeitfahrer' },
      III: { title: 'Typ III', desc: 'Aggressiv / Experte', detail: 'Hohe Retention für steile Hänge' },
      IIIplus: { title: 'Typ III+', desc: 'Rennfahrer / Freeride', detail: 'Extreme Wettkampf-Retention' },
    },
    sticky: {
      referenceDin: 'Richtwert DIN',
      seeBreakdown: 'Details ansehen →',
    },
    footer: {
      disclaimer: 'Berechnet geschätzte Z-Werte (DIN) gemäß der internationalen ISO 11088 Norm nur zu Informationszwecken. Bindungen müssen vor dem Skifahren von einem zertifizierten Skitechniker auf kalibrierten Prüfgeräten eingestellt und mechanisch getestet werden.',
      compactAdvisory: 'Nur ISO 11088:2023 Richtwert. Bindungen müssen vor dem Skifahren von einem zertifizierten Skitechniker eingestellt und geprüft werden.',
    },
    gauge: {
      torqueLabel: 'ISO 11088 Auslösemoment',
    },
    result: {
      exampleBanner: 'Standard-Beispielprofil geladen (75 kg · 178 cm · 30 Jahre · Typ II · 305 mm). Passen Sie Ihre Werte an.',
      toastCopied: 'Einstellungskarte in Zwischenablage kopiert!',
      toastLinkCopied: 'Berechnungs-Link in Zwischenablage kopiert!',
      toastShared: 'Erfolgreich geteilt!',
      awaitingProfile: 'Warte auf Fahrerprofil',
      awaitingDesc: 'Geben Sie Gewicht, Größe, Alter, Fahrertyp und Sohlenlänge ein, um Ihre ISO 11088 Einstellung zu berechnen.',
      srSummary: 'Geschätzter DIN-Richtwert ist {din}, finaler Fahrercode {code}, Sohlenlängen-Bereich {bsl}.',
      srSummaryUncoded: 'Geschätzter DIN-Richtwert ist {din}, uncodierte ISO-Zeile (—), Sohlenlängen-Bereich {bsl}.',
      finalCode: 'Endcode',
      bslBracket: 'BSL-Bereich',
      copyCard: 'Karte kopieren',
      copied: 'Kopiert!',
      share: 'Teilen',
      shareTitle: 'Mein Z-Wert (ISO 11088)',
      shareText: 'Mein geschätzter Z-Wert ist {din} (Code {code}) für Sohlenlänge {bsl}.',
      shareTextUncoded: 'Mein geschätzter Z-Wert ist {din} (uncodierte ISO-Zeile) für Sohlenlänge {bsl}.',
      printSheet: 'Drucken',
      calcTrace: 'Berechnungsprotokoll',
      stepperTitle: 'Rechenschritte',
      stepBaseline: '01. Basiswert',
      heightAndWeight: 'Größe & Gewicht',
      stepAdjusted: '02. Angepasst',
      ageShort: 'Alter',
      standardAge: 'Standardalter',
      bslShort: 'BSL',
      stepResult: '03. Ergebnis',
      baselineCode: 'Basis-Fahrercode:',
      baselineDesc: 'Körpermaße entsprechen',
      skierTypeModifier: 'Fahrertyp-Modifikator:',
      skierTypeDesc: 'Angewandter Versatz von',
      step: 'Schritt',
      steps: 'Schritte',
      ageModifier: 'Altersmodifikator:',
      ageDesc: 'Altersversatz von',
      finalCode2: 'Endcode',
      matrixIntersection: 'Matrixschnittpunkt:',
      matrixDesc: 'geschnitten mit',
      matrixYields: 'ergibt',
      copyHeader: '=== DIN Calculator Pro Einstellungskarte ===',
      copyRefDin: 'Geschätzter DIN-Richtwert',
      copyBaselineCode: 'Basis-Fahrercode',
      copyTypeMod: 'Fahrertyp-Modifikator',
      copyAgeMod: 'Altersmodifikator',
      copyFinalCode: 'Finaler Fahrercode',
      copyBslBracket: 'Sohlenlängen-Bereich',
      copyStandard: 'Norm: ISO 11088:2023 (Ausgabe 7)',
      copyNote: 'Hinweis: Bindungen müssen von einem zertifizierten Skitechniker eingestellt und geprüft werden.',
      copyUrl: 'Berechnet auf: https://dincalculatorpro.com',
    },
    notes: {
      'note.heightLower': 'Körpergröße ({heightCm} cm / Buchstabe {heightCode}) liegt in der Tabelle tiefer als das Gewicht ({weightKg} kg / Buchstabe {weightCode}). Die ISO-Norm schreibt die Verwendung des sichereren Basis-Buchstabens {baselineCode} vor.',
      'note.weightLower': 'Körpergewicht ({weightKg} kg / Buchstabe {weightCode}) liegt in der Tabelle tiefer als die Größe ({heightCm} cm / Buchstabe {heightCode}). Sichererer Basis-Buchstabe {baselineCode} verwendet.',
      'note.lightSkierCapped': 'Für Skifahrer mit 13 kg oder weniger schreibt ISO 11088 strikt vor, dass keine Anpassungen für Fahrertyp oder Alter vorgenommen werden dürfen.',
      'note.typeMinusI': 'Fahrertyp -I (äußerst vorsichtig) passt die Einstellung um 1 Zeile nach oben an (-1 Buchstabe).',
      'note.typeMinusINotAllowed': 'Fahrertyp -I ist für Skifahrer mit 17 kg oder weniger nicht zulässig.',
      'note.typeII': 'Fahrertyp II (durchschnittlich) passt die Einstellung um 1 Zeile nach unten an (+1 Buchstabe).',
      'note.typeIII': 'Fahrertyp III (aggressiv) passt die Einstellung um 2 Zeilen nach unten an (+2 Buchstaben).',
      'note.typeIIIplus': 'Fahrertyp III+ (Rennläufer/Extrem) passt die Einstellung um 3 Zeilen nach unten an (+3 Buchstaben).',
      'note.ageJunior': 'Kinderalter ({age} Jahre) erfordert eine Sicherheitskorrektur um 1 Zeile nach oben (-1 Buchstabe).',
      'note.ageSenior': 'Alter 50+ ({age} Jahre) erfordert eine Sicherheitskorrektur um 1 Zeile nach oben (-1 Buchstabe).',
      'note.bslNonStandard': 'Sohlenlänge von {bslMm} mm liegt außerhalb der Standardspalte für Buchstabe {code}; horizontal auf den nächsten gültigen ISO-Wert ({din}) angepasst.',
      'note.bslNonStandardUncoded': 'Sohlenlänge von {bslMm} mm liegt außerhalb der Standardspalte für die uncodierte ISO-Zeile; horizontal auf den nächsten gültigen ISO-Wert ({din}) angepasst.',
      'note.bslClampedMin': 'Eingegebene Sohlenlänge ({rawBsl} mm) liegt unter dem Minimum von 200 mm; auf {clampedBsl} mm für die ISO-11088-Berechnung begrenzt.',
      'note.bslClampedMax': 'Eingegebene Sohlenlänge ({rawBsl} mm) überschreitet das Maximum von 400 mm; auf {clampedBsl} mm für die ISO-11088-Berechnung begrenzt.',
    },
    family: {
      defaultSkierName: 'Fahrer 1 (Erwachsener)',
      title: 'Familien- & Gruppenprofile',
      savedLocally: 'Lokal im Browser gespeichert ({count} Profile)',
      manage: 'Profile',
      updateActive: 'Aktives Profil aktualisieren',
      printRoster: 'Gruppenliste drucken',
      removeSkier: 'Profil entfernen',
      namePlaceholder: 'z. B. Leo (9 J.)',
      save: 'Speichern',
      addSkier: '+ Profil hinzufügen',
      cancel: 'Abbrechen',
      rosterTitle: 'Familien- & Gruppenliste Skibindungen',
      rosterDesc: 'Legen Sie diese Übersicht bei der Ankunft im Skiverleih oder Skiservice vor. Alle Werte berechnet nach ISO 11088:2023 (Ausgabe 7).',
      colName: 'Name',
      colDin: 'Richtwert DIN',
      colCode: 'Fahrercode',
      colAbility: 'Fahrertyp',
      colBsl: 'Sohlenlänge (BSL)',
      colBody: 'Gewicht / Größe',
      rosterNotice: 'Hinweis: Bindungen müssen vor dem Skifahren von zertifizierten Skitechnikern auf kalibrierten Prüfgeräten eingestellt und mechanisch getestet werden.',
      printTable: 'Liste drucken',
    },
    slip: {
      defaultSkier: 'Fahrer 1',
      title: 'Werkstatt-Einstellkarte für Skiservice',
      skierLabel: 'FAHRER:',
      skierPlaceholder: 'Name des Fahrers',
      standardBadge: 'ISO 11088:2023 (Ausg. 7)',
      refDin: 'Richtwert DIN',
      torqueIndicator: 'Auslösemoment-Skala',
      finalCode: 'Finaler Fahrercode',
      tableInterval: 'Tabelle-1-Intervall',
      ability: 'Fahrertyp',
      bslLength: 'Sohlenlänge',
      weight: 'Gewicht',
      heightAge: 'Größe / Alter',
      checklistTitle: 'Mechanische Werkstatt-Prüfliste (Fachbetrieb)',
      check1: 'Anpressdruck-Indikator (Forward Pressure) an Markierung ausgerichtet',
      check2: 'Gleitplatten-Spiel (AFD) geprüft (0,5-mm-Kartentest)',
      check3: 'Sohlennorm geprüft (ISO 5355 Alpin / ISO 23223 GripWalk)',
      check4: 'Kalibrierter Auslösetest durchgeführt (ASTM F1063 / ISO 11110)',
      disclaimer: 'Nur geschätzter Richtwert. Bindungen müssen vor dem Skifahren von einem zertifizierten Skitechniker auf kalibrierten Prüfgeräten eingestellt und getestet werden.',
      copyText: 'Text kopieren',
      copied: 'Kopiert!',
      printCard: 'Werkstattkarte drucken',
      copyCardTitle: 'SKIBINDUNGS-EINSTELLKARTE (ISO 11088:2023)',
      copySkierTag: 'Fahrer / Name',
      copyRefDin: 'Geschätzter DIN-Richtwert',
      copyFinalCode: 'Finaler Fahrercode',
      copyAbility: 'Fahrertyp',
      copyBsl: 'Sohlenlänge (BSL)',
      copyWeight: 'Gewicht',
      copyHeight: 'Größe',
      copyAge: 'Alter',
      copyChecklistTitle: 'WERKSTATT-PRÜFLISTE (NUR FACHPERSONAL):',
      copyCheck1: '[ ] Anpressdruck-Indikator geprüft',
      copyCheck2: '[ ] Gleitplatten-Spiel (AFD) geprüft',
      copyCheck3: '[ ] Sohlennorm geprüft (ISO 5355 / ISO 23223)',
      copyCheck4: '[ ] Mechanischer Auslösetest (ASTM F1063 / ISO 11110)',
      copyUrl: 'Berechnet auf: https://dincalculatorpro.com',
      copyStandard: 'Norm: ISO 11088:2023 (Ausgabe 7)',
    },
    matrix: {
      title: 'ISO 11088 Referenztabelle',
      desc: 'Das Fadenkreuz bildet den berechneten Fahrercode und die Sohlenlänge auf die ISO-Einstellmatrix ab.',
      skierCode: 'Fahrercode',
      bracket: 'Körpermaße',
      footnote: 'Norm-Spezifikation: ISO 11088:2023 Tabelle B.1 (Einstellwerte nach Fahrercode und Sohlenlänge)',
      viewCode: 'Code',
      viewWtKg: 'Gew. (kg)',
      viewWtLbs: 'Gew. (lbs)',
      viewHtCm: 'Gr. (cm)',
      viewHtFt: 'Gr. (ft)',
      blankCellTitle: 'Leeres Feld: Es gilt der nächste gültige ISO-Nachbarwert.',
    },
  },
  fr: {
    common: {
      code: 'Code',
      type: 'Type',
      close: 'Fermer',
      din: 'DIN',
      yrs: 'ans',
      kg: 'kg',
      lbs: 'lbs',
      cm: 'cm',
      mm: 'mm',
      ft: 'pi',
      in: 'po',
    },
    calc: {
      weight: 'Poids',
      height: 'Taille',
      age: 'Âge',
      bsl: 'Longueur de Semelle (BSL)',
      results: 'Votre DIN recommandé',
    },
    form: {
      basic: 'Basique',
      advanced: 'Avancé',
      unitSystemLabel: "Système d'unités",
      unitImperialBadge: 'LBS / FT (Impérial)',
      unitMetricBadge: 'KG / CM (Métrique)',
      imperial: 'Impérial (lbs, ft)',
      metric: 'Métrique (kg, cm)',
      physicalDimensions: 'Dimensions corporelles',
      isoStep: 'Étape ISO 1 & 2',
      childModifier: 'Enfant (-1 Modificateur de code)',
      seniorModifier: 'Senior (-1 Modificateur de code)',
      standardAdult: 'Adulte standard (0 modificateur)',
      skierTypeClassification: 'Classification du type de skieur',
      typeGuide: 'Guide des types',
      whoThisIsFor: 'Profil recommandé :',
      bslStamped: 'Estampillé sur le talon de la chaussure en mm',
      bslFinder: 'Trouver BSL',
      currentValue: 'Valeur BSL actuelle',
      estimateFromShoeSize: 'Estimer à partir de la pointure',
      commonPresets: 'Valeurs courantes :',
      isoCalibrationNotice: 'Avis de calibration ISO 11088',
      valWeightRange: 'Poids en dehors des plages du tableau ISO 11088 (10–130 kg). Consultez un atelier spécialisé.',
      valHeightRange: 'Taille en dehors des plages du tableau ISO 11088 (100–220 cm).',
      valAgeRange: "L'âge doit être compris entre 3 et 100 ans pour le calcul standard.",
      valBslNotice: 'La longueur de semelle (BSL) est généralement de 250 à 350 mm pour adultes (200 à 250 mm juniors). Vérifiez le nombre gravé au talon.',
    },
    aria: {
      decreaseWeight: 'Diminuer le poids',
      increaseWeight: 'Augmenter le poids',
      decreaseHeight: 'Diminuer la taille',
      increaseHeight: 'Augmenter la taille',
      heightFt: 'Taille en pieds',
      heightIn: 'Taille en pouces',
      decreaseAge: "Diminuer l'âge",
      increaseAge: "Augmenter l'âge",
      decreaseBsl: 'Diminuer la longueur de semelle',
      increaseBsl: 'Augmenter la longueur de semelle',
    },
    skierType: {
      minusI: { title: 'Type -I', desc: 'Extrêmement prudent', detail: 'Tension de déclenchement minimale pour débutants' },
      I: { title: 'Type I', desc: 'Prudent / Débutant', detail: 'Pistes vertes & bleues douces' },
      II: { title: 'Type II', desc: 'Modéré / Tout-Terrain', detail: 'Skieur récréatif standard' },
      III: { title: 'Type III', desc: 'Agressif / Expert', detail: 'Haute rétention pour pentes raides' },
      IIIplus: { title: 'Type III+', desc: 'Compétiteur / Freeride', detail: 'Rétention de compétition extrême' },
    },
    sticky: {
      referenceDin: 'DIN de référence',
      seeBreakdown: 'Voir le détail →',
    },
    footer: {
      disclaimer: "Calcule les réglages de déclenchement DIN estimés selon la norme internationale ISO 11088 à titre d'information. Les fixations doivent être réglées et testées mécaniquement par un technicien qualifié.",
      compactAdvisory: "Estimation indicative ISO 11088:2023 uniquement. Les fixations doivent être réglées et testées par un technicien qualifié avant de skier.",
    },
    gauge: {
      torqueLabel: 'Couple ISO 11088',
    },
    result: {
      exampleBanner: "Profil standard chargé à titre d'exemple (75 kg · 178 cm · 30 ans · Type II · 305 mm). Ajustez vos valeurs pour personnaliser.",
      toastCopied: 'Fiche de réglage copiée dans le presse-papier !',
      toastLinkCopied: 'Lien de calcul copié dans le presse-papier !',
      toastShared: 'Partagé avec succès !',
      awaitingProfile: 'En attente du profil skieur',
      awaitingDesc: 'Saisissez poids, taille, âge, type de skieur et longueur de semelle pour calculer votre réglage ISO 11088.',
      srSummary: 'Le réglage DIN de référence estimé est {din}, code skieur final {code}, plage de semelle {bsl}.',
      srSummaryUncoded: 'Le réglage DIN de référence estimé est {din}, ligne ISO sans code (—), plage de semelle {bsl}.',
      finalCode: 'Code final',
      bslBracket: 'Plage BSL',
      copyCard: 'Copier la fiche',
      copied: 'Copié !',
      share: 'Partager',
      shareTitle: 'Mon réglage DIN (ISO 11088)',
      shareText: 'Mon réglage DIN estimé est {din} (Code {code}) pour une semelle de {bsl}.',
      shareTextUncoded: 'Mon réglage DIN estimé est {din} (ligne ISO sans code) pour une semelle de {bsl}.',
      printSheet: 'Imprimer',
      calcTrace: 'Trace de calcul',
      stepperTitle: 'Étapes de calcul',
      stepBaseline: '01. Base',
      heightAndWeight: 'Taille & Poids',
      stepAdjusted: '02. Ajusté',
      ageShort: 'Âge',
      standardAge: 'Âge standard',
      bslShort: 'BSL',
      stepResult: '03. Résultat',
      baselineCode: 'Code skieur de base :',
      baselineDesc: 'Les dimensions correspondent à',
      skierTypeModifier: 'Modificateur de type :',
      skierTypeDesc: 'Décalage appliqué de',
      step: 'Étape',
      steps: 'Étapes',
      ageModifier: "Modificateur d'âge :",
      ageDesc: "Décalage d'âge de",
      finalCode2: 'Code final',
      matrixIntersection: 'Intersection matricielle :',
      matrixDesc: 'croisé avec',
      matrixYields: 'donne',
      copyHeader: '=== Fiche de réglage DIN Calculator Pro ===',
      copyRefDin: 'DIN de référence estimé',
      copyBaselineCode: 'Code skieur de base',
      copyTypeMod: 'Modificateur de type',
      copyAgeMod: "Modificateur d'âge",
      copyFinalCode: 'Code skieur final',
      copyBslBracket: 'Plage de longueur de semelle',
      copyStandard: 'Norme : ISO 11088:2023 (Édition 7)',
      copyNote: 'Note : Les fixations doivent être réglées et testées par un technicien qualifié.',
      copyUrl: 'Calculé sur : https://dincalculatorpro.com',
    },
    notes: {
      'note.heightLower': "La taille ({heightCm} cm / Code {heightCode}) est inférieure sur le tableau au poids ({weightKg} kg / Code {weightCode}). La norme ISO impose l'utilisation du code de base plus sécuritaire {baselineCode}.",
      'note.weightLower': 'Le poids ({weightKg} kg / Code {weightCode}) est inférieur sur le tableau à la taille ({heightCm} cm / Code {heightCode}). Code de base plus sécuritaire {baselineCode} utilisé.',
      'note.lightSkierCapped': "Pour les skieurs de 13 kg ou moins, la norme ISO 11088 interdit strictement tout ajustement selon le type de skieur ou l'âge.",
      'note.typeMinusI': "Le type de skieur -I (extrêmement prudent) décale le réglage d'une ligne vers le haut (-1 lettre).",
      'note.typeMinusINotAllowed': "Le type de skieur -I n'est pas autorisé pour les skieurs de 17 kg ou moins.",
      'note.typeII': "Le type de skieur II (intermédiaire) décale le réglage d'une ligne vers le bas (+1 lettre).",
      'note.typeIII': 'Le type de skieur III (agressif) décale le réglage de deux lignes vers le bas (+2 lettres).',
      'note.typeIIIplus': 'Le type de skieur III+ (compétiteur/extrême) décale le réglage de trois lignes vers le bas (+3 lettres).',
      'note.ageJunior': "L'âge junior ({age} ans) applique un ajustement de sécurité d'une ligne vers le haut (-1 lettre).",
      'note.ageSenior': "L'âge supérieur à 50 ans ({age} ans) applique un ajustement de sécurité d'une ligne vers le haut (-1 lettre).",
      'note.bslNonStandard': 'La longueur de semelle de {bslMm} mm correspond à une colonne non standard pour le code {code} ; ajustée horizontalement au réglage ISO valide le plus proche ({din}).',
      'note.bslNonStandardUncoded': 'La longueur de semelle de {bslMm} mm correspond à une colonne non standard pour la ligne ISO sans code ; ajustée horizontalement au réglage ISO valide le plus proche ({din}).',
      'note.bslClampedMin': 'La longueur de semelle saisie ({rawBsl} mm) est inférieure au minimum de 200 mm ; limitée à {clampedBsl} mm pour la norme ISO 11088.',
      'note.bslClampedMax': 'La longueur de semelle saisie ({rawBsl} mm) dépasse le maximum de 400 mm ; limitée à {clampedBsl} mm pour la norme ISO 11088.',
    },
    family: {
      defaultSkierName: 'Skieur 1 (Adulte)',
      title: 'Profils Famille & Groupe',
      savedLocally: 'Enregistré localement ({count} skieurs)',
      manage: 'Profils',
      updateActive: 'Mettre à jour le profil',
      printRoster: 'Imprimer la liste',
      removeSkier: 'Supprimer le skieur',
      namePlaceholder: 'ex. Léo (9 ans)',
      save: 'Enregistrer',
      addSkier: '+ Ajouter un skieur',
      cancel: 'Annuler',
      rosterTitle: 'Fiche Récapitulative Famille & Groupe',
      rosterDesc: 'Présentez cette fiche récapitulative à votre magasin de location ou atelier à votre arrivée. Valeurs calculées selon ISO 11088:2023 (Édition 7).',
      colName: 'Skieur',
      colDin: 'DIN de réf.',
      colCode: 'Code skieur',
      colAbility: 'Niveau',
      colBsl: 'Semelle (BSL)',
      colBody: 'Poids / Taille',
      rosterNotice: 'Avis : Les fixations doivent être réglées et testées sur banc dynamométrique calibré par un technicien qualifié avant de skier.',
      printTable: 'Imprimer le tableau',
    },
    slip: {
      defaultSkier: 'Skieur 1',
      title: 'Fiche de Réglage Atelier Ski',
      skierLabel: 'SKIEUR :',
      skierPlaceholder: 'Nom du skieur',
      standardBadge: 'ISO 11088:2023 (Éd. 7)',
      refDin: 'DIN de référence',
      torqueIndicator: 'Indicateur de couple',
      finalCode: 'Code skieur final',
      tableInterval: 'Intervalle Tableau 1',
      ability: 'Niveau',
      bslLength: 'Longueur BSL',
      weight: 'Poids',
      heightAge: 'Taille / Âge',
      checklistTitle: 'Liste de contrôle mécanique en atelier agréé',
      check1: 'Témoin de poussée longitudinale aligné sur le repère',
      check2: 'Jeu de plaque antifriction (AFD) vérifié (test carte 0,5 mm)',
      check3: 'Norme de semelle vérifiée (ISO 5355 Alpin / ISO 23223 GripWalk)',
      check4: 'Test de déclenchement sur banc calibré effectué (ASTM F1063 / ISO 11110)',
      disclaimer: 'Valeur indicative uniquement. Les fixations doivent être réglées et testées sur banc calibré par un technicien agréé avant de skier.',
      copyText: 'Copier le texte',
      copied: 'Copié !',
      printCard: 'Imprimer la fiche',
      copyCardTitle: 'FICHE DE RÉGLAGE FIXATION SKI (ISO 11088:2023)',
      copySkierTag: 'Skieur / Nom',
      copyRefDin: 'DIN de référence estimé',
      copyFinalCode: 'Code skieur final',
      copyAbility: 'Niveau de ski',
      copyBsl: 'Longueur de semelle (BSL)',
      copyWeight: 'Poids',
      copyHeight: 'Taille',
      copyAge: 'Âge',
      copyChecklistTitle: 'CONTRÔLE ATELIER (TECHNICIEN AGRÉÉ UNIQUEMENT) :',
      copyCheck1: '[ ] Témoin de poussée longitudinale vérifié',
      copyCheck2: '[ ] Jeu latéral de plaque AFD vérifié',
      copyCheck3: '[ ] Norme de semelle inspectée (ISO 5355 / ISO 23223)',
      copyCheck4: '[ ] Test dynamométrique effectué (ASTM F1063 / ISO 11110)',
      copyUrl: 'Calculé sur : https://dincalculatorpro.com',
      copyStandard: 'Norme : ISO 11088:2023 (Édition 7)',
    },
    matrix: {
      title: 'Matrice de référence ISO 11088',
      desc: 'Le réticule croise le code skieur calculé et la plage de longueur de semelle sur la grille.',
      skierCode: 'Code skieur',
      bracket: 'Plage physique',
      footnote: 'Spécification de la norme : Tableau B.1 ISO 11088:2023 (Réglages selon code skieur et semelle)',
      viewCode: 'Code',
      viewWtKg: 'Poids (kg)',
      viewWtLbs: 'Poids (lbs)',
      viewHtCm: 'Taille (cm)',
      viewHtFt: 'Taille (pi)',
      blankCellTitle: "Cellule vide : la règle ISO de proximité horizontale s'applique.",
    },
  },
  it: {
    common: {
      code: 'Codice',
      type: 'Tipo',
      close: 'Chiudi',
      din: 'DIN',
      yrs: 'anni',
      kg: 'kg',
      lbs: 'lbs',
      cm: 'cm',
      mm: 'mm',
      ft: 'ft',
      in: 'in',
    },
    calc: {
      weight: 'Peso',
      height: 'Altezza',
      age: 'Età',
      bsl: 'Lunghezza Suola (BSL)',
      results: 'Il tuo DIN consigliato',
    },
    form: {
      basic: 'Base',
      advanced: 'Avanzato',
      unitSystemLabel: 'Sistema di unità',
      unitImperialBadge: 'LBS / FT (Imperiale)',
      unitMetricBadge: 'KG / CM (Metrico)',
      imperial: 'Imperiale (lbs, ft)',
      metric: 'Metrico (kg, cm)',
      physicalDimensions: 'Dimensioni fisiche',
      isoStep: 'Fase ISO 1 & 2',
      childModifier: 'Bambino (-1 Modificatore codice)',
      seniorModifier: 'Senior (-1 Modificatore codice)',
      standardAdult: 'Adulto standard (0 modificatore)',
      skierTypeClassification: 'Classificazione tipo sciatore',
      typeGuide: 'Guida ai tipi',
      whoThisIsFor: 'Profilo consigliato:',
      bslStamped: 'Stampato sul tallone dello scarpone in mm',
      bslFinder: 'Trova BSL',
      currentValue: 'Valore BSL attuale',
      estimateFromShoeSize: 'Stima dal numero di scarpa',
      commonPresets: 'Valori comuni:',
      isoCalibrationNotice: 'Avviso di calibrazione ISO 11088',
      valWeightRange: "Peso al di fuori dell'intervallo standard ISO 11088 (10–130 kg). Rivolgiti a un laboratorio specializzato.",
      valHeightRange: "Altezza al di fuori dell'intervallo standard ISO 11088 (100–220 cm).",
      valAgeRange: "L'età deve essere compresa tra 3 e 100 anni per la taratura standard.",
      valBslNotice: 'La lunghezza scafo (BSL) è solitamente di 250–350 mm per adulti (200–250 mm per bambini). Controlla il numero a 3 cifre impresso sul tallone.',
    },
    aria: {
      decreaseWeight: 'Diminuisci peso',
      increaseWeight: 'Aumenta peso',
      decreaseHeight: 'Diminuisci altezza',
      increaseHeight: 'Aumenta altezza',
      heightFt: 'Altezza in piedi',
      heightIn: 'Altezza in pollici',
      decreaseAge: 'Diminuisci età',
      increaseAge: 'Aumenta età',
      decreaseBsl: 'Diminuisci lunghezza suola',
      increaseBsl: 'Aumenta lunghezza suola',
    },
    skierType: {
      minusI: { title: 'Tipo -I', desc: 'Estremamente prudente', detail: 'Tensione di rilascio minima per principianti' },
      I: { title: 'Tipo I', desc: 'Prudente / Principiante', detail: 'Piste verdi e blu dolci' },
      II: { title: 'Tipo II', desc: 'Moderato / Tutto-montagna', detail: 'Sciatore ricreativo standard' },
      III: { title: 'Tipo III', desc: 'Aggressivo / Esperto', detail: 'Alta ritenzione per pendii ripidi' },
      IIIplus: { title: 'Tipo III+', desc: 'Gara / Freeride', detail: 'Ritenzione da competizione estrema' },
    },
    sticky: {
      referenceDin: 'DIN di riferimento',
      seeBreakdown: 'Vedi dettagli →',
    },
    footer: {
      disclaimer: 'Calcola i valori DIN stimati secondo la norma ISO 11088 a scopo informativo. Gli attacchi devono essere regolati e testati meccanicamente da un tecnico qualificato.',
      compactAdvisory: 'Solo valore indicativo ISO 11088:2023. Gli attacchi devono essere regolati e testati da un tecnico certificato prima di sciare.',
    },
    gauge: {
      torqueLabel: 'Coppia ISO 11088',
    },
    result: {
      exampleBanner: "Profilo standard caricato a titolo d'esempio (75 kg · 178 cm · 30 anni · Tipo II · 305 mm). Modifica i parametri per personalizzare.",
      toastCopied: 'Scheda taratura copiata negli appunti!',
      toastLinkCopied: 'Link di calcolo copiato negli appunti!',
      toastShared: 'Condiviso con successo!',
      awaitingProfile: 'In attesa del profilo sciatore',
      awaitingDesc: 'Inserisci peso, altezza, età, tipo sciatore e lunghezza suola per calcolare il tuo valore DIN ISO 11088.',
      srSummary: 'Il valore DIN di riferimento stimato è {din}, codice sciatore finale {code}, fascia lunghezza suola {bsl}.',
      srSummaryUncoded: 'Il valore DIN di riferimento stimato è {din}, riga ISO senza codice (—), fascia lunghezza suola {bsl}.',
      finalCode: 'Codice finale',
      bslBracket: 'Intervallo BSL',
      copyCard: 'Copia scheda',
      copied: 'Copiato!',
      share: 'Condividi',
      shareTitle: 'Il mio valore DIN (ISO 11088)',
      shareText: 'La mia taratura DIN stimata è {din} (Codice {code}) per lunghezza suola {bsl}.',
      shareTextUncoded: 'La mia taratura DIN stimata è {din} (riga ISO senza codice) per lunghezza suola {bsl}.',
      printSheet: 'Stampa',
      calcTrace: 'Traccia di calcolo',
      stepperTitle: 'Passaggi di calcolo',
      stepBaseline: '01. Base',
      heightAndWeight: 'Altezza & Peso',
      stepAdjusted: '02. Corretto',
      ageShort: 'Età',
      standardAge: 'Età standard',
      bslShort: 'BSL',
      stepResult: '03. Risultato',
      baselineCode: 'Codice sciatore base:',
      baselineDesc: 'Le dimensioni fisiche corrispondono a',
      skierTypeModifier: 'Modificatore tipo sciatore:',
      skierTypeDesc: 'Spostamento applicato di',
      step: 'Passo',
      steps: 'Passi',
      ageModifier: 'Modificatore età:',
      ageDesc: 'Spostamento età di',
      finalCode2: 'Codice finale',
      matrixIntersection: 'Intersezione matrice:',
      matrixDesc: 'intersecato con',
      matrixYields: 'dà',
      copyHeader: '=== Scheda Taratura DIN Calculator Pro ===',
      copyRefDin: 'DIN di riferimento stimato',
      copyBaselineCode: 'Codice sciatore base',
      copyTypeMod: 'Modificatore tipo sciatore',
      copyAgeMod: 'Modificatore età',
      copyFinalCode: 'Codice sciatore finale',
      copyBslBracket: 'Fascia lunghezza suola',
      copyStandard: 'Norma: ISO 11088:2023 (Edizione 7)',
      copyNote: 'Nota: Gli attacchi devono essere calibrati e testati da uno skiman certificato.',
      copyUrl: 'Calcolato su: https://dincalculatorpro.com',
    },
    notes: {
      'note.heightLower': "L'altezza ({heightCm} cm / Codice {heightCode}) si trova più in alto nella tabella rispetto al peso ({weightKg} kg / Codice {weightCode}). Lo standard ISO impone l'uso del codice base più sicuro {baselineCode}.",
      'note.weightLower': "Il peso ({weightKg} kg / Codice {weightCode}) si trova più in alto nella tabella rispetto all'altezza ({heightCm} cm / Codice {heightCode}). Usato il codice base più sicuro {baselineCode}.",
      'note.lightSkierCapped': 'Per sciatori di peso pari o inferiore a 13 kg, la norma ISO 11088 vieta rigorosamente qualsiasi modifica per tipo di sciatore o età.',
      'note.typeMinusI': 'Tipo di sciatore -I (estremamente prudente) sposta la regolazione di 1 riga in su (-1 lettera).',
      'note.typeMinusINotAllowed': 'Il tipo di sciatore -I non è consentito per sciatori di peso pari o inferiore a 17 kg.',
      'note.typeII': 'Tipo di sciatore II (intermedio) sposta la regolazione di 1 riga in giù (+1 lettera).',
      'note.typeIII': 'Tipo di sciatore III (aggressivo) sposta la regolazione di 2 righe in giù (+2 lettere).',
      'note.typeIIIplus': 'Tipo di sciatore III+ (agonista/estremo) sposta la regolazione di 3 righe in giù (+3 lettere).',
      'note.ageJunior': "L'età junior ({age} anni) applica una correzione di sicurezza di 1 riga in su (-1 lettera).",
      'note.ageSenior': "L'età oltre i 50 anni ({age} anni) applica una correzione di sicurezza di 1 riga in su (-1 lettera).",
      'note.bslNonStandard': 'La lunghezza scafo di {bslMm} mm ricade in una colonna non standard per il codice {code}; corretta orizzontalmente all\'impostazione ISO valida più vicina ({din}).',
      'note.bslNonStandardUncoded': 'La lunghezza scafo di {bslMm} mm ricade in una colonna non standard per la riga ISO senza codice; corretta orizzontalmente all\'impostazione ISO valida più vicina ({din}).',
      'note.bslClampedMin': 'La lunghezza scafo inserita ({rawBsl} mm) è inferiore al minimo di 200 mm; limitata a {clampedBsl} mm per la tabella ISO 11088.',
      'note.bslClampedMax': 'La lunghezza scafo inserita ({rawBsl} mm) supera il massimo di 400 mm; limitata a {clampedBsl} mm per la tabella ISO 11088.',
    },
    family: {
      defaultSkierName: 'Sciatore 1 (Adulto)',
      title: 'Profili Famiglia & Gruppo',
      savedLocally: 'Salvato localmente ({count} sciatori)',
      manage: 'Profili',
      updateActive: 'Aggiorna profilo attivo',
      printRoster: 'Stampa elenco gruppo',
      removeSkier: 'Rimuovi sciatore',
      namePlaceholder: 'es. Leo (9 anni)',
      save: 'Salva',
      addSkier: '+ Aggiungi sciatore',
      cancel: 'Annulla',
      rosterTitle: 'Scheda Attacchi Sci Famiglia & Gruppo',
      rosterDesc: "Consegna questa scheda riepilogativa al noleggio o al laboratorio sci all'arrivo. Valori calcolati secondo ISO 11088:2023 (Edizione 7).",
      colName: 'Sciatore',
      colDin: 'DIN rif.',
      colCode: 'Codice',
      colAbility: 'Livello',
      colBsl: 'Suola (BSL)',
      colBody: 'Peso / Altezza',
      rosterNotice: 'Avviso: gli attacchi devono essere calibrati, regolati e testati su banco dinamometrico da un tecnico qualificato prima di sciare.',
      printTable: 'Stampa tabella',
    },
    slip: {
      defaultSkier: 'Sciatore 1',
      title: 'Scheda Tecnica per Laboratorio Sci',
      skierLabel: 'SCIATORE:',
      skierPlaceholder: 'Nome sciatore',
      standardBadge: 'ISO 11088:2023 (Ed. 7)',
      refDin: 'DIN di riferimento',
      torqueIndicator: 'Indicatore coppia',
      finalCode: 'Codice sciatore finale',
      tableInterval: 'Intervallo Tabella 1',
      ability: 'Livello',
      bslLength: 'Lunghezza BSL',
      weight: 'Peso',
      heightAge: 'Altezza / Età',
      checklistTitle: 'Lista di verifica meccanica per laboratorio certificato',
      check1: 'Indicatore di pressione longitudinale allineato',
      check2: 'Gioco piastrina antifrizione (AFD) verificato (test 0,5 mm)',
      check3: 'Norma suola verificata (ISO 5355 Alpino / ISO 23223 GripWalk)',
      check4: 'Test di sgancio su banco calibrato completato (ASTM F1063 / ISO 11110)',
      disclaimer: 'Solo valore indicativo. Gli attacchi devono essere regolati e testati su banco calibrato da un tecnico certificato prima di sciare.',
      copyText: 'Copia testo',
      copied: 'Copiato!',
      printCard: 'Stampa scheda',
      copyCardTitle: 'SCHEDA TARATURA ATTACCHI SCI (ISO 11088:2023)',
      copySkierTag: 'Sciatore / Nome',
      copyRefDin: 'DIN di riferimento stimato',
      copyFinalCode: 'Codice sciatore finale',
      copyAbility: 'Livello sciatore',
      copyBsl: 'Lunghezza suola (BSL)',
      copyWeight: 'Peso',
      copyHeight: 'Altezza',
      copyAge: 'Età',
      copyChecklistTitle: 'LISTA CONTROLLO LABORATORIO (SOLO TECNICI CERTIFICATI):',
      copyCheck1: '[ ] Indicatore pressione longitudinale verificato',
      copyCheck2: '[ ] Gioco laterale piastrina AFD verificato',
      copyCheck3: '[ ] Norma suola verificata (ISO 5355 / ISO 23223)',
      copyCheck4: '[ ] Test dinamometrico completato (ASTM F1063 / ISO 11110)',
      copyUrl: 'Calcolato su: https://dincalculatorpro.com',
      copyStandard: 'Norma: ISO 11088:2023 (Edizione 7)',
    },
    matrix: {
      title: 'Matrice di riferimento ISO 11088',
      desc: 'Il mirino incrocia il codice sciatore e la fascia di suola nella matrice ISO.',
      skierCode: 'Codice sciatore',
      bracket: 'Fascia corporea',
      footnote: 'Specifica tecnica: Tabella B.1 ISO 11088:2023 (Valori secondo codice sciatore e BSL)',
      viewCode: 'Codice',
      viewWtKg: 'Peso (kg)',
      viewWtLbs: 'Peso (lbs)',
      viewHtCm: 'Alt. (cm)',
      viewHtFt: 'Alt. (ft)',
      blankCellTitle: 'Cella vuota: si applica la regola ISO del valore adiacente più vicino.',
    },
  },
};

export function getCalcUi(lang?: string): CalcUiStrings {
  if (lang && lang in CALC_UI) {
    return CALC_UI[lang as CalcLocale];
  }
  return CALC_UI.en;
}
