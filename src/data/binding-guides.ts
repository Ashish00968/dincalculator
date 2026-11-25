export interface BindingGuideFaq {
  question: string;
  answer: string;
}

export interface BindingGuideSpec {
  slug: string;
  url: string;
  brand: string;
  modelsCovered: string[];
  title: string;
  h1: string;
  subtitle: string;
  dinRange: string;
  soleStandards: string[];
  driverSpec: string;
  afdMechanism: string;
  forwardPressureSummary: string;
  forwardPressureSteps: string[];
  afdSteps: string[];
  commonMistakes: string[];
  faqs: BindingGuideFaq[];
}

export const BINDING_GUIDES: Record<string, BindingGuideSpec> = {
  'marker-squire-11': {
    slug: 'marker-squire-11',
    url: '/bindings/marker-squire-11/',
    brand: 'Marker',
    modelsCovered: ['Marker Squire 11', 'Marker Griffon 13 ID', 'Marker Jester 16 ID'],
    title: 'Marker Squire 11 & Griffon Forward Pressure & DIN Guide',
    h1: 'Marker Squire 11 & Griffon 13: Forward Pressure & DIN Guide',
    subtitle:
      'Step-by-step reference for Marker forward pressure screw alignment, Sole.ID vs Gliding GW AFD toe height, and DIN scale ranges.',
    dinRange: 'Squire 11: 3.0–11.0 | Griffon 13 ID: 4.0–13.0 | Jester 16 ID: 6.0–16.0',
    soleStandards: ['ISO 5355 Alpine', 'ISO 23223 GripWalk', 'ISO 9523 Touring (ID models only)'],
    driverSpec: 'Pozidriv #3 (PZ3) — never use a standard Phillips #2',
    afdMechanism: 'Gliding AFD (Squire/GW) or Adjustable Sole.ID AFD (Griffon/Jester ID)',
    forwardPressureSummary:
      'On Marker Squire 11, Griffon 13, and Jester 16 bindings, forward pressure is correct when the rear silver/black adjustment screw head sits completely flush with the plastic heel housing when the boot is locked in.',
    forwardPressureSteps: [
      'Lock the ski boot firmly into the toe and heel piece (ensure the boot sole is clean and snow-free).',
      'Inspect the rear-facing forward pressure screw at the back of the heel track (below the heel DIN window).',
      'If the screw protrudes outward, the heel is too far forward (over-compressed). Turn counter-clockwise to back the heel track up.',
      'If the screw is recessed inside the housing, the heel is too far back (under-pressured). Turn clockwise until the screw head is perfectly flush with the surrounding housing.',
      'Unclip and re-step the boot into the binding, then re-verify that the screw remains flush.',
    ],
    afdSteps: [
      'On Squire 11 (GW), the Gliding AFD is self-height-adjusting for ISO 5355 Alpine and ISO 23223 GripWalk soles.',
      'On Griffon 13 ID and Jester 16 ID, locate the vertical AFD height screw under the front toe piece.',
      'Use a standard 0.5 mm plastic AFD test strip (or business-card gauge) between the boot sole toe lug and the AFD plate.',
      'Turn the toe height screw until the test strip pulls out with light, even resistance—not pinched tight and not loose.',
    ],
    commonMistakes: [
      'Using a Phillips #2 screwdriver instead of a Pozidriv #3 (PZ3), which strips Marker DIN and forward pressure screw heads.',
      'Checking the forward pressure screw without the ski boot stepped into the binding.',
      'Running ISO 9523 touring boots in a Squire 11 (which is GW/Alpine only, not Sole.ID).',
    ],
    faqs: [
      {
        question: 'Where is the forward pressure indicator on Marker Squire 11?',
        answer:
          'On the Marker Squire 11, the forward pressure indicator is the rear-most screw at the bottom back of the heel piece. With the boot clicked in, the screw head must sit completely flush with the black/silver housing.',
      },
      {
        question: 'What screwdriver fits Marker Squire 11 and Griffon 13?',
        answer:
          'Marker bindings require a Pozidriv #3 (PZ3) bit for both DIN spring screws and the rear forward pressure screw.',
      },
      {
        question: 'Are Marker Squire 11 bindings GripWalk compatible?',
        answer:
          'Current Marker Squire 11 models marked GW or GripWalk accept both ISO 5355 Alpine and ISO 23223 GripWalk adult soles, but do not accept ISO 9523 touring soles (which require Sole.ID models like Griffon 13 ID).',
      },
    ],
  },
  'salomon-strive-warden': {
    slug: 'salomon-strive-warden',
    url: '/bindings/salomon-strive-warden/',
    brand: 'Salomon / Atomic',
    modelsCovered: ['Salomon Strive 12 & 14 GW', 'Salomon Warden MNC 11 & 13', 'Atomic Strive & Warden'],
    title: 'Salomon Strive & Warden MNC Adjustment & DIN Guide',
    h1: 'Salomon Strive & Warden MNC: Forward Pressure, AFD & DIN Guide',
    subtitle:
      'Complete reference for Salomon and Atomic Strive GW and Warden MNC bindings, including the rear tab indicator and MNC toe height adjustment.',
    dinRange: 'Warden MNC 11: 3.5–11.0 | Strive 12 GW: 3.5–12.0 | Strive 14 GW: 5.0–14.0',
    soleStandards: ['ISO 5355 Alpine', 'ISO 23223 GripWalk', 'ISO 9523 Touring & WTR (Warden MNC only)'],
    driverSpec: 'Pozidriv #3 (PZ3)',
    afdMechanism: 'Sliding GW AFD (Strive) or Manual Height-Adjustable MNC Toe (Warden MNC)',
    forwardPressureSummary:
      'On Salomon Strive and Warden bindings, forward pressure is correct when the metal locking tab at the rear of the heel base aligns inside the stamped indicator window (flush/centered with the housing arrows) with the boot clicked in.',
    forwardPressureSteps: [
      'Lift the rear metal locking tab to slide the heel track to the approximate Boot Sole Length (BSL) marking.',
      'Step the boot firmly into the binding so the heel cup snaps closed.',
      'Look at the metal tab/window at the back of the heel base: the line or edge of the tab must sit inside the designated indicator window (flush with the reference mark).',
      'If too loose or too tight, pop the boot out, lift the tab to shift one tooth forward or back, and re-test.',
    ],
    afdSteps: [
      'On Strive 12/14 GW, the LDN toe auto-adapts to ISO 5355 Alpine and ISO 23223 GripWalk soles.',
      'On Warden MNC 11/13, check the manual toe-height screw on the front/side of the toe housing.',
      'Adjust toe height so a 0.5 mm calibration strip slides between the boot sole and AFD pad with slight drag.',
      'Always verify release torque on a calibrated shop bench after changing between Alpine, GripWalk, and Touring soles.',
    ],
    commonMistakes: [
      'Confusing Strive GW (Alpine + GripWalk only) with Warden MNC (which also accepts WTR and ISO 9523 touring soles).',
      'Forgetting to lower the Warden MNC toe height when switching from a Touring/GripWalk boot back to a flat Alpine sole.',
      'Setting forward pressure with snow packed under the boot heel.',
    ],
    faqs: [
      {
        question: 'How do you check forward pressure on Salomon Strive 14 GW?',
        answer:
          'Click the boot into the binding and inspect the rear heel track indicator window. The metal adjustment tab edge must sit squarely within the marked window.',
      },
      {
        question: 'What is the difference between Salomon Strive GW and Warden MNC?',
        answer:
          'Strive GW has a low-profile LDN toe compatible with Alpine and GripWalk soles without manual toe height adjustment. Warden MNC has a manual height-adjustable toe compatible with Alpine, GripWalk, WTR, and ISO 9523 touring soles.',
      },
    ],
  },
  'look-pivot': {
    slug: 'look-pivot',
    url: '/bindings/look-pivot/',
    brand: 'Look',
    modelsCovered: ['Look Pivot 12 GW', 'Look Pivot 14 GW', 'Look Pivot 15 GW', 'Look SPX 12 GW'],
    title: 'Look Pivot 12 / 14 / 15 GW Forward Pressure & DIN Guide',
    h1: 'Look Pivot 12, 14 & 15 GW: Forward Pressure & DIN Guide',
    subtitle:
      'How to read the dual turntable heel windows on Look Pivot bindings, verify GripWalk AFD compatibility, and set ISO 11088 DIN values.',
    dinRange: 'Pivot 12 GW: 4.0–12.0 | Pivot 14 GW: 5.0–14.0 | Pivot 15 GW: 6.0–15.0',
    soleStandards: ['ISO 5355 Alpine', 'ISO 23223 GripWalk (GW models)'],
    driverSpec: 'Pozidriv #3 (PZ3)',
    afdMechanism: 'Self-adjusting GW AFD (Pivot GW) / Fixed Alpine on older non-GW Pivot',
    forwardPressureSummary:
      'On Look Pivot bindings, forward pressure is verified through the two small side windows on the rear turntable heel track: the yellow or white internal indicator bar must sit centered between the two bracket lines with the boot locked in.',
    forwardPressureSteps: [
      'Ensure the boot sole is clean and step into the Pivot toe and turntable heel.',
      'Inspect the two small oval indicator windows on the sides of the rear heel base.',
      'Turn both heel track adjustment screws evenly (side-to-side or rear) until the internal indicator bar sits squarely in the center of the window range.',
      'Cycle the heel piece once and re-check both sides for even alignment.',
    ],
    afdSteps: [
      'Pivot GW models feature a spring-loaded GripWalk AFD that automatically adapts to ISO 5355 Alpine and ISO 23223 GripWalk.',
      'Older non-GW Look Pivot models have a fixed Alpine-only toe and MUST NOT be used with GripWalk soles.',
      'Note: Look Pivot bindings have a narrow ~15–20 mm heel track adjustment range; verify your BSL fits the mounted drill pattern.',
    ],
    commonMistakes: [
      'Trying to fit a boot >10 mm different in BSL onto an existing Look Pivot mount without remounting.',
      'Using GripWalk boots in an older non-GW Look Pivot binding.',
      'Unevenly turning the left/right heel track screws.',
    ],
    faqs: [
      {
        question: 'How do you read the forward pressure window on Look Pivot bindings?',
        answer:
          'With the boot clicked in, look through the side windows on the heel track. The white/yellow indicator line must sit centered within the marked bracket zone.',
      },
      {
        question: 'How much BSL adjustment range does a Look Pivot have?',
        answer:
          'Look Pivot turntable bindings typically offer only ~15–20 mm of total heel track adjustment, much less than rail or standard track bindings.',
      },
    ],
  },
  'tyrolia-attack': {
    slug: 'tyrolia-attack',
    url: '/bindings/tyrolia-attack/',
    brand: 'Tyrolia',
    modelsCovered: ['Tyrolia Attack 11 GW', 'Tyrolia Attack 14 GW', 'Tyrolia Attack 17 GW'],
    title: 'Tyrolia Attack 11 / 14 / 17 GW Adjustment & DIN Guide',
    h1: 'Tyrolia Attack 11, 14 & 17 GW: Forward Pressure & DIN Guide',
    subtitle:
      'Reference guide for Tyrolia Attack FR PRO3 toe AFD, rear serrated forward pressure tab alignment, and DIN release settings.',
    dinRange: 'Attack 11 GW: 3.0–11.0 | Attack 14 GW: 4.0–14.0 | Attack 17 GW: 6.0–17.0',
    soleStandards: ['ISO 5355 Alpine', 'ISO 23223 GripWalk'],
    driverSpec: 'Pozidriv #3 (PZ3)',
    afdMechanism: 'Mechanical FR PRO3 Sliding AFD',
    forwardPressureSummary:
      'On Tyrolia Attack bindings, forward pressure is correct when the serrated silver locking tab at the rear of the heel sits flush inside the notched plastic housing window when the boot is stepped in.',
    forwardPressureSteps: [
      'Lift the rear serrated metal tab with a flat screwdriver or PZ3 tip to slide the heel piece to match your boot BSL.',
      'Snap the boot firmly into the binding.',
      'Check the rear serrated tab: the rear face of the tab must align within the recessed notch/ticks of the heel housing.',
      'Re-clip the boot and confirm the tab does not sit proud (too loose) or buried past the notch (too tight).',
    ],
    afdSteps: [
      'Tyrolia Attack GW bindings use the FR PRO3 mechanical AFD that accommodates ISO 5355 Alpine and ISO 23223 GripWalk boots.',
      'Keep the AFD sliding surface clean and free of dried wax or grit so lateral release friction stays within ISO 9462 tolerances.',
    ],
    commonMistakes: [
      'Confusing older Tyrolia Attack AT/GW models with non-GW Attack 11/13/16 bindings.',
      'Allowing dirt or ski wax to foul the mechanical AFD slider.',
    ],
    faqs: [
      {
        question: 'Where is the forward pressure indicator on Tyrolia Attack 14 GW?',
        answer:
          'At the very back of the heel track, the serrated silver adjustment tab must sit flush inside the notched indicator zone when the boot is locked into the binding.',
      },
      {
        question: 'Are Tyrolia Attack GW bindings compatible with GripWalk boots?',
        answer:
          'Yes. All Tyrolia Attack GW bindings feature the FR PRO3 toe piece certified for both ISO 5355 Alpine and ISO 23223 GripWalk soles.',
      },
    ],
  },
};
