import { useEffect } from 'react';
import { XIcon as X, FootprintsIcon as Footprints } from '../ui/Icons';
import { getToolsUi } from '../../i18n/tools-ui';
import { BslLookupTool } from './BslLookupTool';

interface BslModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBsl?: (bsl: number) => void;
  lang?: string;
}

export function BslModal({ isOpen, onClose, onSelectBsl, lang = 'en' }: BslModalProps) {
  const t = getToolsUi(lang).bsl;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="bsl-modal-title"
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-canvas border border-hairline rounded-2xl shadow-2xl p-6 sm:p-8 text-ink"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-hairline">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-input border border-hairline text-primary shadow-inner">
              <Footprints className="w-5 h-5" />
            </div>
            <div>
              <h3 id="bsl-modal-title" className="text-lg font-semibold tracking-tight text-ink">
                {t.title}
              </h3>
              <p className="text-xs text-mute">
                {t.subtitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-mute hover:text-ink hover:bg-input rounded-lg transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual Boot Diagram */}
        <div className="my-5 p-4 rounded-xl bg-parchment border border-hairline flex flex-col md:flex-row items-center gap-5">
          <div className="w-full md:w-1/2 flex flex-col items-center">
            <div className="relative w-full h-28 flex items-center justify-center">
              <svg
                viewBox="0 0 240 100"
                className="w-full h-full drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M 50 15 C 60 15, 65 35, 75 45 L 140 45 C 160 45, 195 55, 205 75 L 205 85 L 25 85 L 25 45 C 25 25, 40 15, 50 15 Z" fill="var(--theme-canvas)" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                <rect x="52" y="25" width="22" height="4" rx="2" fill="var(--theme-input)" />
                <rect x="58" y="37" width="22" height="4" rx="2" fill="var(--theme-input)" />
                <rect x="95" y="55" width="26" height="4" rx="2" fill="var(--theme-input)" />
                <rect x="135" y="58" width="26" height="4" rx="2" fill="var(--theme-input)" />
                <rect x="20" y="80" width="30" height="9" rx="2" fill="var(--theme-ink)" stroke="var(--theme-hairline)" strokeWidth="1" />
                <rect x="175" y="80" width="35" height="9" rx="2" fill="var(--theme-ink)" stroke="var(--theme-hairline)" strokeWidth="1" />
                <circle cx="35" cy="84" r="6" fill="#38BDF8" />
                <text x="35" y="86.5" fontSize="5.5" fontWeight="bold" fill="#000000" textAnchor="middle" fontFamily="monospace">305</text>
              </svg>
            </div>
            <div className="text-center mt-2">
              <span className="caption-mono text-sky-600 dark:text-cyan-400 bg-sky-500/10 border border-sky-500/20 px-2.5 py-1 rounded-full">
                {t.lookForNumber}
              </span>
            </div>
          </div>

          <div className="w-full md:w-1/2 space-y-2 text-xs text-mute">
            <div className="flex items-start gap-2">
              <span className="w-4 h-4 rounded-full bg-input border border-hairline text-ink flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">1</span>
              <p><strong className="text-ink">{t.mondoNotBsl}</strong> {t.mondoDesc}</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-4 h-4 rounded-full bg-input border border-hairline text-ink flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">2</span>
              <p><strong className="text-ink">{t.checkHeel}</strong> {t.heelDesc}</p>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-4 h-4 rounded-full bg-input border border-hairline text-ink flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">3</span>
              <p><strong className="text-ink">{t.measureTip}</strong> {t.measureDesc}</p>
            </div>
          </div>
        </div>

        {/* Searchable Brand × Mondo BSL Lookup */}
        <BslLookupTool
          lang={lang}
          compact={true}
          onSelectBsl={(bsl) => {
            if (onSelectBsl) {
              onSelectBsl(bsl);
              onClose();
            }
          }}
        />

        {/* Footer */}
        <div className="mt-5 pt-4 border-t border-hairline flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-primary text-canvas hover:bg-primary/90 text-xs font-semibold transition-colors cursor-pointer"
          >
            {t.done}
          </button>
        </div>
      </div>
    </div>
  );
}
