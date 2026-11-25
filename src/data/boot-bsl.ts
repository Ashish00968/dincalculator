export interface BootBslEntry {
  brand: string;
  series: string;
  mondo: string;
  usMen: string;
  usWomen: string;
  eu: string;
  bslMm: number;
  shellBreak: boolean;
  category: 'adult' | 'junior';
  notes: string;
}

export const BOOT_BSL_DATABASE: BootBslEntry[] = [
  // Generic / Baseline Reference
  { brand: 'Generic Baseline', series: 'Standard Alpine Shell', mondo: '22.5', usMen: '4.5', usWomen: '5.5', eu: '36', bslMm: 265, shellBreak: true, category: 'adult', notes: 'Typical reference; verify stamped heel lug.' },
  { brand: 'Generic Baseline', series: 'Standard Alpine Shell', mondo: '23.5', usMen: '5.5', usWomen: '6.5', eu: '37.5', bslMm: 275, shellBreak: true, category: 'adult', notes: 'Typical reference; verify stamped heel lug.' },
  { brand: 'Generic Baseline', series: 'Standard Alpine Shell', mondo: '24.5', usMen: '6.5', usWomen: '7.5', eu: '38.5', bslMm: 285, shellBreak: true, category: 'adult', notes: 'Typical reference; verify stamped heel lug.' },
  { brand: 'Generic Baseline', series: 'Standard Alpine Shell', mondo: '25.5', usMen: '7.5', usWomen: '8.5', eu: '40', bslMm: 295, shellBreak: true, category: 'adult', notes: 'Typical reference; verify stamped heel lug.' },
  { brand: 'Generic Baseline', series: 'Standard Alpine Shell', mondo: '26.5', usMen: '8.5', usWomen: '9.5', eu: '41.5', bslMm: 305, shellBreak: true, category: 'adult', notes: 'Typical reference; verify stamped heel lug.' },
  { brand: 'Generic Baseline', series: 'Standard Alpine Shell', mondo: '27.5', usMen: '9.5', usWomen: '10.5', eu: '42.5', bslMm: 315, shellBreak: true, category: 'adult', notes: 'Typical reference; verify stamped heel lug.' },
  { brand: 'Generic Baseline', series: 'Standard Alpine Shell', mondo: '28.5', usMen: '10.5', usWomen: '11.5', eu: '44', bslMm: 325, shellBreak: true, category: 'adult', notes: 'Typical reference; verify stamped heel lug.' },
  { brand: 'Generic Baseline', series: 'Standard Alpine Shell', mondo: '29.5', usMen: '11.5', usWomen: '12.5', eu: '45', bslMm: 335, shellBreak: true, category: 'adult', notes: 'Typical reference; verify stamped heel lug.' },
  { brand: 'Generic Baseline', series: 'Standard Alpine Shell', mondo: '30.5', usMen: '12.5', usWomen: '—', eu: '46.5', bslMm: 345, shellBreak: true, category: 'adult', notes: 'Typical reference; verify stamped heel lug.' },

  // Salomon
  { brand: 'Salomon', series: 'S/Pro & X Pro', mondo: '24.5', usMen: '6.5', usWomen: '7.5', eu: '38.5', bslMm: 284, shellBreak: true, category: 'adult', notes: 'Shares 24.0/24.5 outer shell.' },
  { brand: 'Salomon', series: 'S/Pro & X Pro', mondo: '25.5', usMen: '7.5', usWomen: '8.5', eu: '40', bslMm: 294, shellBreak: true, category: 'adult', notes: 'Shares 25.0/25.5 outer shell.' },
  { brand: 'Salomon', series: 'S/Pro & X Pro', mondo: '26.5', usMen: '8.5', usWomen: '9.5', eu: '41.5', bslMm: 304, shellBreak: true, category: 'adult', notes: 'Shares 26.0/26.5 outer shell.' },
  { brand: 'Salomon', series: 'S/Pro & X Pro', mondo: '27.5', usMen: '9.5', usWomen: '10.5', eu: '42.5', bslMm: 314, shellBreak: true, category: 'adult', notes: 'Shares 27.0/27.5 outer shell.' },
  { brand: 'Salomon', series: 'S/Pro & X Pro', mondo: '28.5', usMen: '10.5', usWomen: '11.5', eu: '44', bslMm: 324, shellBreak: true, category: 'adult', notes: 'Shares 28.0/28.5 outer shell.' },
  { brand: 'Salomon', series: 'S/Pro & X Pro', mondo: '29.5', usMen: '11.5', usWomen: '12.5', eu: '45', bslMm: 334, shellBreak: true, category: 'adult', notes: 'Shares 29.0/29.5 outer shell.' },
  { brand: 'Salomon', series: 'Shift Pro AT', mondo: '26.5', usMen: '8.5', usWomen: '9.5', eu: '41.5', bslMm: 306, shellBreak: true, category: 'adult', notes: 'GripWalk + tech inserts; slightly longer lug.' },
  { brand: 'Salomon', series: 'Shift Pro AT', mondo: '27.5', usMen: '9.5', usWomen: '10.5', eu: '42.5', bslMm: 316, shellBreak: true, category: 'adult', notes: 'GripWalk + tech inserts.' },

  // Atomic
  { brand: 'Atomic', series: 'Hawx Ultra', mondo: '24.5', usMen: '6.5', usWomen: '7.5', eu: '38.5', bslMm: 280, shellBreak: true, category: 'adult', notes: 'Narrow 98 mm last; shorter shell.' },
  { brand: 'Atomic', series: 'Hawx Ultra', mondo: '25.5', usMen: '7.5', usWomen: '8.5', eu: '40', bslMm: 290, shellBreak: true, category: 'adult', notes: 'Sits directly on 290/291 mm DIN boundary.' },
  { brand: 'Atomic', series: 'Hawx Ultra', mondo: '26.5', usMen: '8.5', usWomen: '9.5', eu: '41.5', bslMm: 300, shellBreak: true, category: 'adult', notes: '5 mm shorter than Hawx Prime.' },
  { brand: 'Atomic', series: 'Hawx Ultra', mondo: '27.5', usMen: '9.5', usWomen: '10.5', eu: '42.5', bslMm: 310, shellBreak: true, category: 'adult', notes: 'Sits directly on 310/311 mm DIN boundary.' },
  { brand: 'Atomic', series: 'Hawx Prime', mondo: '25.5', usMen: '7.5', usWomen: '8.5', eu: '40', bslMm: 295, shellBreak: true, category: 'adult', notes: 'Medium 100 mm last.' },
  { brand: 'Atomic', series: 'Hawx Prime', mondo: '26.5', usMen: '8.5', usWomen: '9.5', eu: '41.5', bslMm: 305, shellBreak: true, category: 'adult', notes: 'Medium 100 mm last.' },
  { brand: 'Atomic', series: 'Hawx Prime', mondo: '27.5', usMen: '9.5', usWomen: '10.5', eu: '42.5', bslMm: 315, shellBreak: true, category: 'adult', notes: 'Medium 100 mm last.' },
  { brand: 'Atomic', series: 'Hawx Prime', mondo: '28.5', usMen: '10.5', usWomen: '11.5', eu: '44', bslMm: 325, shellBreak: true, category: 'adult', notes: 'Medium 100 mm last.' },

  // Lange
  { brand: 'Lange', series: 'RX / Shadow / XT3', mondo: '24.5', usMen: '6.5', usWomen: '7.5', eu: '38.5', bslMm: 286, shellBreak: true, category: 'adult', notes: 'Standard Lange adult shell mold.' },
  { brand: 'Lange', series: 'RX / Shadow / XT3', mondo: '25.5', usMen: '7.5', usWomen: '8.5', eu: '40', bslMm: 296, shellBreak: true, category: 'adult', notes: 'Standard Lange adult shell mold.' },
  { brand: 'Lange', series: 'RX / Shadow / XT3', mondo: '26.5', usMen: '8.5', usWomen: '9.5', eu: '41.5', bslMm: 306, shellBreak: true, category: 'adult', notes: 'Standard Lange adult shell mold.' },
  { brand: 'Lange', series: 'RX / Shadow / XT3', mondo: '27.5', usMen: '9.5', usWomen: '10.5', eu: '42.5', bslMm: 316, shellBreak: true, category: 'adult', notes: 'Standard Lange adult shell mold.' },
  { brand: 'Lange', series: 'RX / Shadow / XT3', mondo: '28.5', usMen: '10.5', usWomen: '11.5', eu: '44', bslMm: 326, shellBreak: true, category: 'adult', notes: 'Standard Lange adult shell mold.' },

  // Rossignol
  { brand: 'Rossignol', series: 'Alltrack / Pure / Hi-Speed', mondo: '24.5', usMen: '6.5', usWomen: '7.5', eu: '38.5', bslMm: 285, shellBreak: true, category: 'adult', notes: 'Adult Alltrack / Hi-Speed shell.' },
  { brand: 'Rossignol', series: 'Alltrack / Pure / Hi-Speed', mondo: '25.5', usMen: '7.5', usWomen: '8.5', eu: '40', bslMm: 295, shellBreak: true, category: 'adult', notes: 'Adult Alltrack / Hi-Speed shell.' },
  { brand: 'Rossignol', series: 'Alltrack / Pure / Hi-Speed', mondo: '26.5', usMen: '8.5', usWomen: '9.5', eu: '41.5', bslMm: 305, shellBreak: true, category: 'adult', notes: 'Adult Alltrack / Hi-Speed shell.' },
  { brand: 'Rossignol', series: 'Alltrack / Pure / Hi-Speed', mondo: '27.5', usMen: '9.5', usWomen: '10.5', eu: '42.5', bslMm: 315, shellBreak: true, category: 'adult', notes: 'Adult Alltrack / Hi-Speed shell.' },
  { brand: 'Rossignol', series: 'Alltrack / Pure / Hi-Speed', mondo: '28.5', usMen: '10.5', usWomen: '11.5', eu: '44', bslMm: 325, shellBreak: true, category: 'adult', notes: 'Adult Alltrack / Hi-Speed shell.' },

  // Head
  { brand: 'Head', series: 'Formula / Edge / Raptor', mondo: '24.5', usMen: '6.5', usWomen: '7.5', eu: '38.5', bslMm: 283, shellBreak: true, category: 'adult', notes: 'Formula & Edge adult shells.' },
  { brand: 'Head', series: 'Formula / Edge / Raptor', mondo: '25.5', usMen: '7.5', usWomen: '8.5', eu: '40', bslMm: 293, shellBreak: true, category: 'adult', notes: 'Formula & Edge adult shells.' },
  { brand: 'Head', series: 'Formula / Edge / Raptor', mondo: '26.5', usMen: '8.5', usWomen: '9.5', eu: '41.5', bslMm: 303, shellBreak: true, category: 'adult', notes: 'Formula & Edge adult shells.' },
  { brand: 'Head', series: 'Formula / Edge / Raptor', mondo: '27.5', usMen: '9.5', usWomen: '10.5', eu: '42.5', bslMm: 313, shellBreak: true, category: 'adult', notes: 'Formula & Edge adult shells.' },
  { brand: 'Head', series: 'Formula / Edge / Raptor', mondo: '28.5', usMen: '10.5', usWomen: '11.5', eu: '44', bslMm: 323, shellBreak: true, category: 'adult', notes: 'Formula & Edge adult shells.' },

  // Tecnica
  { brand: 'Tecnica', series: 'Mach1 MV / Cochise', mondo: '24.5', usMen: '6.5', usWomen: '7.5', eu: '38.5', bslMm: 285, shellBreak: true, category: 'adult', notes: 'Mach1 & Cochise standard shell.' },
  { brand: 'Tecnica', series: 'Mach1 MV / Cochise', mondo: '25.5', usMen: '7.5', usWomen: '8.5', eu: '40', bslMm: 295, shellBreak: true, category: 'adult', notes: 'Mach1 & Cochise standard shell.' },
  { brand: 'Tecnica', series: 'Mach1 MV / Cochise', mondo: '26.5', usMen: '8.5', usWomen: '9.5', eu: '41.5', bslMm: 305, shellBreak: true, category: 'adult', notes: 'Mach1 & Cochise standard shell.' },
  { brand: 'Tecnica', series: 'Mach1 MV / Cochise', mondo: '27.5', usMen: '9.5', usWomen: '10.5', eu: '42.5', bslMm: 315, shellBreak: true, category: 'adult', notes: 'Mach1 & Cochise standard shell.' },
  { brand: 'Tecnica', series: 'Mach1 MV / Cochise', mondo: '28.5', usMen: '10.5', usWomen: '11.5', eu: '44', bslMm: 325, shellBreak: true, category: 'adult', notes: 'Mach1 & Cochise standard shell.' },

  // Dalbello
  { brand: 'Dalbello', series: 'Panterra / Cabrio / Lupo', mondo: '24.5', usMen: '6.5', usWomen: '7.5', eu: '38.5', bslMm: 288, shellBreak: true, category: 'adult', notes: '3-piece Cabrio shells run slightly longer.' },
  { brand: 'Dalbello', series: 'Panterra / Cabrio / Lupo', mondo: '25.5', usMen: '7.5', usWomen: '8.5', eu: '40', bslMm: 298, shellBreak: true, category: 'adult', notes: '3-piece Cabrio shells run slightly longer.' },
  { brand: 'Dalbello', series: 'Panterra / Cabrio / Lupo', mondo: '26.5', usMen: '8.5', usWomen: '9.5', eu: '41.5', bslMm: 308, shellBreak: true, category: 'adult', notes: '3-piece Cabrio shells run slightly longer.' },
  { brand: 'Dalbello', series: 'Panterra / Cabrio / Lupo', mondo: '27.5', usMen: '9.5', usWomen: '10.5', eu: '42.5', bslMm: 318, shellBreak: true, category: 'adult', notes: '3-piece Cabrio shells run slightly longer.' },
  { brand: 'Dalbello', series: 'Panterra / Cabrio / Lupo', mondo: '28.5', usMen: '10.5', usWomen: '11.5', eu: '44', bslMm: 328, shellBreak: true, category: 'adult', notes: '3-piece Cabrio shells run slightly longer.' },

  // Nordica
  { brand: 'Nordica', series: 'Speedmachine / Promachine', mondo: '25.5', usMen: '7.5', usWomen: '8.5', eu: '40', bslMm: 295, shellBreak: true, category: 'adult', notes: 'Tri-Force shell mold.' },
  { brand: 'Nordica', series: 'Speedmachine / Promachine', mondo: '26.5', usMen: '8.5', usWomen: '9.5', eu: '41.5', bslMm: 305, shellBreak: true, category: 'adult', notes: 'Tri-Force shell mold.' },
  { brand: 'Nordica', series: 'Speedmachine / Promachine', mondo: '27.5', usMen: '9.5', usWomen: '10.5', eu: '42.5', bslMm: 315, shellBreak: true, category: 'adult', notes: 'Tri-Force shell mold.' },
  { brand: 'Nordica', series: 'Speedmachine / Promachine', mondo: '28.5', usMen: '10.5', usWomen: '11.5', eu: '44', bslMm: 325, shellBreak: true, category: 'adult', notes: 'Tri-Force shell mold.' },

  // K2
  { brand: 'K2', series: 'Recon / Mindbender / Anthem', mondo: '24.5', usMen: '6.5', usWomen: '7.5', eu: '38.5', bslMm: 284, shellBreak: true, category: 'adult', notes: 'Powerlite shell.' },
  { brand: 'K2', series: 'Recon / Mindbender / Anthem', mondo: '25.5', usMen: '7.5', usWomen: '8.5', eu: '40', bslMm: 294, shellBreak: true, category: 'adult', notes: 'Powerlite shell.' },
  { brand: 'K2', series: 'Recon / Mindbender / Anthem', mondo: '26.5', usMen: '8.5', usWomen: '9.5', eu: '41.5', bslMm: 304, shellBreak: true, category: 'adult', notes: 'Powerlite shell.' },
  { brand: 'K2', series: 'Recon / Mindbender / Anthem', mondo: '27.5', usMen: '9.5', usWomen: '10.5', eu: '42.5', bslMm: 314, shellBreak: true, category: 'adult', notes: 'Powerlite shell.' },

  // Fischer
  { brand: 'Fischer', series: 'RC4 / Ranger', mondo: '25.5', usMen: '7.5', usWomen: '8.5', eu: '40', bslMm: 295, shellBreak: true, category: 'adult', notes: 'VACUUM / RC4 shell.' },
  { brand: 'Fischer', series: 'RC4 / Ranger', mondo: '26.5', usMen: '8.5', usWomen: '9.5', eu: '41.5', bslMm: 305, shellBreak: true, category: 'adult', notes: 'VACUUM / RC4 shell.' },
  { brand: 'Fischer', series: 'RC4 / Ranger', mondo: '27.5', usMen: '9.5', usWomen: '10.5', eu: '42.5', bslMm: 315, shellBreak: true, category: 'adult', notes: 'VACUUM / RC4 shell.' },

  // Junior / Kids Shells (Type C)
  { brand: 'Junior / Kids', series: 'Type C Junior Shell', mondo: '18.5', usMen: '11.5 Kids', usWomen: '—', eu: '29', bslMm: 225, shellBreak: false, category: 'junior', notes: 'ISO 5355 Type C junior lug.' },
  { brand: 'Junior / Kids', series: 'Type C Junior Shell', mondo: '19.5', usMen: '12.5 Kids', usWomen: '—', eu: '30.5', bslMm: 235, shellBreak: false, category: 'junior', notes: 'ISO 5355 Type C junior lug.' },
  { brand: 'Junior / Kids', series: 'Type C Junior Shell', mondo: '20.5', usMen: '1.5 Youth', usWomen: '—', eu: '32', bslMm: 245, shellBreak: false, category: 'junior', notes: 'ISO 5355 Type C junior lug.' },
  { brand: 'Junior / Kids', series: 'Type C Junior Shell', mondo: '21.5', usMen: '2.5 Youth', usWomen: '4.0', eu: '34', bslMm: 255, shellBreak: false, category: 'junior', notes: 'Transition size: verify Type C vs Adult Type A sole stamp.' },
];

export function getBootBrands(): string[] {
  const seen = new Set<string>();
  for (const entry of BOOT_BSL_DATABASE) {
    seen.add(entry.brand);
  }
  return Array.from(seen);
}

export function getIsoBslBracketLabel(bslMm: number): string {
  if (bslMm <= 230) return '≤ 230 mm';
  if (bslMm <= 250) return '231–250 mm';
  if (bslMm <= 270) return '251–270 mm';
  if (bslMm <= 290) return '271–290 mm';
  if (bslMm <= 310) return '291–310 mm';
  if (bslMm <= 330) return '311–330 mm';
  if (bslMm <= 350) return '331–350 mm';
  return '≥ 351 mm';
}

export function searchBootBsl(options: { brand?: string; query?: string }): BootBslEntry[] {
  const brandFilter = (options.brand || '').trim().toLowerCase();
  const q = (options.query || '').trim().toLowerCase();

  return BOOT_BSL_DATABASE.filter((entry) => {
    if (brandFilter && brandFilter !== 'all' && entry.brand.toLowerCase() !== brandFilter) {
      return false;
    }
    if (!q) return true;
    return (
      entry.brand.toLowerCase().includes(q) ||
      entry.series.toLowerCase().includes(q) ||
      entry.mondo.toLowerCase().includes(q) ||
      entry.usMen.toLowerCase().includes(q) ||
      entry.usWomen.toLowerCase().includes(q) ||
      entry.eu.toLowerCase().includes(q) ||
      String(entry.bslMm).includes(q)
    );
  });
}
