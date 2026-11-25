declare module '../../scripts/generate-locale-audit.mjs' {
  export interface LocaleAuditRecord {
    route: string;
    locale: string;
    detectedLang: string;
    pctTarget: number;
    words: number;
    h1: string;
    translatedH1: 'yes' | 'no';
    targetMatches: number;
    enMatches: number;
  }

  export function auditHtmlFile(filePath: string, distDir?: string): LocaleAuditRecord;
}
