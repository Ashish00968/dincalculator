import { useState, useEffect } from 'react';
import { formatSkierCode } from '../../engine/din-engine';
import type { DinResult, SkierProfile } from '../../engine/types';
import {
  XIcon as X,
  PrinterIcon as Printer,
  CopyIcon as Copy,
  CheckIcon as Check,
  ShieldAlertIcon as ShieldAlert,
  CheckCircle2Icon as CheckCircle2,
} from '../ui/Icons';
import { getCalcUi } from '../../i18n/client-ui';

interface TechnicianSlipModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: SkierProfile;
  result: DinResult;
  lang?: string;
}

export function TechnicianSlipModal({
  isOpen,
  onClose,
  profile,
  result,
  lang = 'en',
}: TechnicianSlipModalProps) {
  const t = getCalcUi(lang);
  const [skierName, setSkierName] = useState(t.slip.defaultSkier);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSkierName(t.slip.defaultSkier);
  }, [t.slip.defaultSkier]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const displayWeightKg = Math.round(profile.weightKg);
  const displayWeightLbs = Math.round(profile.weightLbs ?? profile.weightKg / 0.45359237);
  const displayHeightCm = Math.round(profile.heightCm ?? 178);
  const displayHeightInches = Math.round(profile.heightInches ?? (profile.heightCm ?? 178) / 2.54);

  const handlePrint = () => {
    window.print();
  };

  const handleCopy = async () => {
    const summary = `===========================================
${t.slip.copyCardTitle}
===========================================
${t.slip.copySkierTag}: ${skierName}
${t.slip.copyRefDin}: ${result.din.toFixed(2)}
${t.slip.copyFinalCode}: ${formatSkierCode(result.adjustedCode, t.common.code)}
${t.slip.copyAbility}: ${t.common.type} ${profile.skierType}
${t.slip.copyBsl}: ${profile.bslMm} ${t.common.mm} (${result.bslRangeLabel})
${t.slip.copyWeight}: ${displayWeightKg} ${t.common.kg} (${displayWeightLbs} ${t.common.lbs})
${t.slip.copyHeight}: ${displayHeightCm} ${t.common.cm} (${displayHeightInches} ${t.common.in})
${t.slip.copyAge}: ${profile.age} ${t.common.yrs}

${t.slip.copyChecklistTitle}
${t.slip.copyCheck1}
${t.slip.copyCheck2}
${t.slip.copyCheck3}
${t.slip.copyCheck4}

${t.slip.copyUrl}
${t.slip.copyStandard}
===========================================`;

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="tech-slip-title"
    >
      <div
        className="relative w-full max-w-lg bg-canvas border border-hairline rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-hairline bg-parchment/60">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
            <h3 id="tech-slip-title" className="text-sm font-bold text-ink tracking-tight uppercase font-mono">
              {t.slip.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-hairline text-mute hover:text-ink transition-colors cursor-pointer"
            aria-label={t.common.close}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Printable Card Area */}
        <div className="p-6 overflow-y-auto space-y-5 text-ink print-clean-area">
          {/* Card Frame (Physical Ticket Look) */}
          <div className="p-5 rounded-xl border-2 border-dashed border-hairline bg-parchment space-y-4">
            {/* Top row: Skier Name & Standard */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-hairline pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-mute font-mono">{t.slip.skierLabel}</span>
                <input
                  type="text"
                  value={skierName}
                  onChange={(e) => setSkierName((e.target as HTMLInputElement).value)}
                  className="px-2 py-0.5 rounded border border-hairline bg-canvas text-xs font-semibold text-ink focus:outline-none focus:ring-1 focus:ring-primary w-40"
                  placeholder={t.slip.skierPlaceholder}
                />
              </div>
              <span className="text-[11px] font-mono text-primary font-bold">
                {t.slip.standardBadge}
              </span>
            </div>

            {/* Hero Readout */}
            <div className="grid grid-cols-2 gap-3 text-center py-2">
              <div className="p-3.5 rounded-lg bg-canvas border border-hairline">
                <span className="text-[10px] font-mono uppercase tracking-wider text-mute block mb-0.5">
                  {t.slip.refDin}
                </span>
                <span className="text-3xl font-extrabold font-mono text-primary">
                  {result.din.toFixed(2)}
                </span>
                <span className="text-[10px] text-mute font-mono block mt-0.5">
                  {t.slip.torqueIndicator}
                </span>
              </div>
              <div className="p-3.5 rounded-lg bg-canvas border border-hairline">
                <span className="text-[10px] font-mono uppercase tracking-wider text-mute block mb-0.5">
                  {t.slip.finalCode}
                </span>
                <span className="text-3xl font-extrabold font-mono text-ink">
                  {formatSkierCode(result.adjustedCode, t.common.code)}
                </span>
                <span className="text-[10px] text-mute font-mono block mt-0.5">
                  {t.slip.tableInterval}
                </span>
              </div>
            </div>

            {/* Profile Matrix Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2 rounded bg-canvas border border-hairline">
                <span className="text-[10px] text-mute block">{t.slip.ability}</span>
                <span className="font-semibold text-ink">{t.common.type} {profile.skierType}</span>
              </div>
              <div className="p-2 rounded bg-canvas border border-hairline">
                <span className="text-[10px] text-mute block">{t.slip.bslLength}</span>
                <span className="font-semibold text-ink">{profile.bslMm} {t.common.mm}</span>
              </div>
              <div className="p-2 rounded bg-canvas border border-hairline">
                <span className="text-[10px] text-mute block">{t.slip.weight}</span>
                <span className="font-semibold text-ink">{displayWeightKg} {t.common.kg} / {displayWeightLbs} {t.common.lbs}</span>
              </div>
              <div className="p-2 rounded bg-canvas border border-hairline">
                <span className="text-[10px] text-mute block">{t.slip.heightAge}</span>
                <span className="font-semibold text-ink">{displayHeightCm} {t.common.cm} · {profile.age} {t.common.yrs}</span>
              </div>
            </div>

            {/* Workshop Verification Checklist */}
            <div className="pt-2 border-t border-hairline space-y-1.5 text-[11px] text-mute">
              <div className="font-semibold text-ink text-xs mb-1 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                <span>{t.slip.checklistTitle}</span>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-hairline text-primary focus:ring-0" />
                <span>{t.slip.check1}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-hairline text-primary focus:ring-0" />
                <span>{t.slip.check2}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-hairline text-primary focus:ring-0" />
                <span>{t.slip.check3}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-hairline text-primary focus:ring-0" />
                <span>{t.slip.check4}</span>
              </label>
            </div>

            {/* Footer Notice */}
            <div className="text-[10px] text-mute leading-relaxed border-t border-hairline pt-2 flex items-start gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
              <span>
                {t.slip.disclaimer}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Action Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4 border-t border-hairline bg-parchment/60">
          <span className="text-xs text-mute font-mono hidden sm:inline">
            dincalculatorpro.com
          </span>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleCopy}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-hairline bg-canvas hover:border-primary/50 text-xs font-semibold text-ink cursor-pointer transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-500">{t.slip.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-mute" />
                  <span>{t.slip.copyText}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-5 py-2 rounded-full bg-primary hover:bg-accent-hover text-canvas text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{t.slip.printCard}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
