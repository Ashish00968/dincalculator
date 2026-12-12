import { useState } from 'react';
import { formatSkierCode } from '../../engine/din-engine';
import type { DinResult, DinNote, SkierProfile } from '../../engine/types';
import { Card, CardContent } from '../ui/Card';
import { DinGauge } from './DinGauge';
import { BindingChecker } from './BindingChecker';
import { TechnicianSlipModal } from './TechnicianSlipModal';
import {
  InfoIcon as Info,
  AlertTriangleIcon as AlertTriangle,
  CheckCircle2Icon as CheckCircle2,
  CopyIcon as Copy,
  PrinterIcon as Printer,
  ChevronDownIcon as ChevronDown,
  ChevronUpIcon as ChevronUp,
  CheckIcon as Check,
  ArrowRightIcon as ArrowRight,
  Share2Icon as Share2,
} from '../ui/Icons';
import { cn } from '../../utils/cn';
import { getCalcUi, type CalcUiStrings } from '../../i18n/client-ui';
import { trackEvent } from '../../utils/analytics';

interface ResultDisplayProps {
  result: DinResult | null;
  profile?: SkierProfile;
  isExample?: boolean;
  lang?: string;
  isCompact?: boolean;
  isEmbed?: boolean;
}

function renderNote(note: DinNote, t: CalcUiStrings): string {
  const noteKey =
    note.key === 'note.bslNonStandard' && note.params?.code === '—'
      ? 'note.bslNonStandardUncoded'
      : note.key;
  const template = t.notes[noteKey] || t.notes[note.key] || note.key;
  if (!note.params) return template;
  return template.replace(/\{(\w+)\}/g, (_, k) => String(note.params![k] ?? ''));
}

export function ResultDisplay({ result, profile, isExample = false, lang = 'en', isCompact = false, isEmbed = false }: ResultDisplayProps) {
  const t = getCalcUi(lang);
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(!isCompact);
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isTechSlipOpen, setIsTechSlipOpen] = useState(false);

  if (!result) {
    return (
      <Card className="h-full flex flex-col items-center justify-center min-h-[420px] p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-input border border-hairline flex items-center justify-center text-mute mb-4 shadow-inner">
          <Info className="w-6 h-6" />
        </div>
        <h3 className="text-base font-semibold text-primary mb-1">{t.result.awaitingProfile}</h3>
        <p className="text-xs text-mute max-w-xs leading-relaxed">
          {t.result.awaitingDesc}
        </p>
      </Card>
    );
  }

  const {
    din,
    baselineCode,
    adjustedCode,
    skierTypeModifier,
    ageModifier,
    bslRangeLabel,
    warningLevel,
    notes,
  } = result;

  const handleCopy = async () => {
    const summary = `${t.result.copyHeader}
${t.result.copyRefDin}: ${din.toFixed(2)}
${t.result.copyBaselineCode}: ${formatSkierCode(baselineCode, t.common.code)}
${t.result.copyTypeMod}: ${skierTypeModifier > 0 ? '+' : ''}${skierTypeModifier}
${t.result.copyAgeMod}: ${ageModifier < 0 ? ageModifier : '0'}
${t.result.copyFinalCode}: ${formatSkierCode(adjustedCode, t.common.code)}
${t.result.copyBslBracket}: ${bslRangeLabel}
${t.result.copyStandard}
${t.result.copyNote}
${t.result.copyUrl}`;

    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      // Fallback visual confirmation
    }
    setCopied(true);
    setToastMessage(t.result.toastCopied);
    if (!isEmbed) {
      trackEvent('result_copied', {
        locale: lang,
        tool_name: 'din_calculator',
      });
    }
    setTimeout(() => {
      setCopied(false);
      setToastMessage(null);
    }, 2500);
  };

  const handleShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : 'https://dincalculatorpro.com';
    const shareTemplate = adjustedCode === '—' ? t.result.shareTextUncoded : t.result.shareText;
    const shareText = shareTemplate
      .replace('{din}', din.toFixed(2))
      .replace('{code}', adjustedCode)
      .replace('{bsl}', bslRangeLabel);

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: t.result.shareTitle,
          text: shareText,
          url: shareUrl,
        });
        setToastMessage(t.result.toastShared);
        if (!isEmbed) {
          trackEvent('result_shared', {
            locale: lang,
            action_type: 'web_share',
          });
        }
        setTimeout(() => setToastMessage(null), 2500);
        return;
      } catch {
        // Fallback to copy link
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Ignore clipboard failure
    }
    setToastMessage(t.result.toastLinkCopied);
    if (!isEmbed) {
      trackEvent('result_shared', {
        locale: lang,
        action_type: 'copy_link',
      });
    }
    setTimeout(() => setToastMessage(null), 2500);
  };

  const handlePrint = () => {
    if (profile) {
      if (!isEmbed) {
        trackEvent('tech_slip_opened', {
          locale: lang,
          tool_name: 'technician_slip',
        });
      }
      setIsTechSlipOpen(true);
    } else {
      window.print();
    }
  };

  const stepWord = (n: number) => (Math.abs(n) !== 1 ? t.result.steps : t.result.step);

  const srTemplate = adjustedCode === '—' ? t.result.srSummaryUncoded : t.result.srSummary;
  const srSummary = srTemplate
    .replace('{din}', din.toFixed(2))
    .replace('{code}', adjustedCode)
    .replace('{bsl}', bslRangeLabel);

  return (
    <div id="calculator-result" className={isCompact ? 'space-y-3' : 'space-y-6'}>
      {/* Screen Reader Live Region */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {srSummary}
      </div>

      {/* Featured Primary Result Card */}
      <Card className="relative overflow-hidden border-hairline bg-canvas">
        <CardContent className={isCompact ? 'pt-3.5 pb-3.5 space-y-3' : 'pt-6 pb-6 space-y-6'}>
          <div className="flex items-center justify-between border-b border-hairline pb-2.5">
            <span className="text-sm font-semibold text-ink flex items-center gap-1.5">
              <span>{t.calc.results}</span>
            </span>
            <span className="text-[11px] font-mono text-mute">ISO 11088:2023</span>
          </div>

          {/* Sensible example profile hint */}
          {isExample && !isCompact && (
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-start gap-2.5 text-xs text-ink/80">
              <span className="text-amber-500 text-sm shrink-0">💡</span>
              <span className="leading-relaxed">
                {t.result.exampleBanner}
              </span>
            </div>
          )}

          <DinGauge din={din} lang={lang} />

          {/* Quick Metrics Grid */}
          <div className={isCompact ? 'grid grid-cols-2 gap-2 pt-1.5 border-t border-hairline' : 'grid grid-cols-2 gap-3 pt-2 border-t border-hairline'}>
            <div className={isCompact ? 'p-2 rounded-xl bg-parchment border border-hairline text-center' : 'p-3 rounded-xl bg-parchment border border-hairline text-center'}>
              <span className="text-xs text-mute block mb-0.5">{t.result.finalCode}</span>
              <span className="text-base font-semibold text-ink font-mono">{formatSkierCode(adjustedCode, t.common.code)}</span>
            </div>
            <div className={isCompact ? 'p-2 rounded-xl bg-parchment border border-hairline text-center' : 'p-3 rounded-xl bg-parchment border border-hairline text-center'}>
              <span className="text-xs text-mute block mb-0.5">{t.result.bslBracket}</span>
              <span className="text-base font-semibold text-ink font-mono">{bslRangeLabel}</span>
            </div>
          </div>

          {/* Binding Scale Check */}
          {!isCompact && <BindingChecker din={din} lang={lang} />}

          {/* Action CTAs */}
          <div className={isCompact ? 'grid grid-cols-3 gap-2 pt-1' : 'grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2'}>
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-canvas border border-hairline hover:border-primary/50 text-ink text-xs sm:text-sm font-medium rounded-full transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-500" />
                  <span className="text-emerald-500 font-semibold">{t.result.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-mute" />
                  <span>{t.result.copyCard}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-canvas border border-hairline hover:border-primary/50 text-ink text-xs sm:text-sm font-medium rounded-full transition-all cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-mute" />
              <span>{t.result.share}</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-primary hover:scale-[0.98] text-canvas text-xs sm:text-sm font-medium rounded-full transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{t.result.printSheet}</span>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Action Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-ink text-canvas shadow-2xl border border-hairline transition-all duration-200"
        >
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-xs font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Step-by-Step Breakdown Accordion */}
      <Card>
        <button
          type="button"
          aria-expanded={isBreakdownOpen}
          aria-controls="din-calc-trace-details"
          className={isCompact ? 'w-full flex items-center justify-between p-3 focus:outline-none cursor-pointer select-none' : 'w-full flex items-center justify-between p-5 focus:outline-none cursor-pointer select-none'}
          onClick={() => setIsBreakdownOpen(!isBreakdownOpen)}
        >
          <div className="flex items-center gap-2 font-semibold text-ink text-sm">
            <Info className="w-4 h-4 text-primary" />
            <span>{t.result.calcTrace}</span>
          </div>
          {isBreakdownOpen ? (
            <ChevronUp className="w-4 h-4 text-mute" />
          ) : (
            <ChevronDown className="w-4 h-4 text-mute" />
          )}
        </button>

        {isBreakdownOpen && (
          <CardContent id="din-calc-trace-details" className="pt-4 space-y-5 text-xs text-mute border-t border-hairline">
            {/* Visual Stepper with connected nodes */}
            <div className="bg-canvas/60 rounded-xl p-3 border border-hairline">
              <div className="text-[11px] font-mono uppercase tracking-wider text-mute mb-2.5 flex items-center justify-between">
                <span>{t.result.stepperTitle}</span>
                <span className="text-primary font-semibold">ISO 11088:2023</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-7 gap-2 items-center">
                {/* Node 1: Baseline Code */}
                <div className="sm:col-span-2 p-2.5 rounded-lg bg-parchment border border-hairline text-center">
                  <div className="text-[10px] font-mono text-mute">{t.result.stepBaseline}</div>
                  <div className="font-mono text-sm font-bold text-ink mt-0.5">{formatSkierCode(baselineCode, t.common.code)}</div>
                  <div className="text-[10px] text-mute truncate mt-0.5">{t.result.heightAndWeight}</div>
                </div>

                {/* Arrow 1 */}
                <div className="sm:col-span-1 flex flex-col items-center justify-center py-1 sm:py-0">
                  <span className="text-[10px] font-mono font-semibold text-primary">
                    {skierTypeModifier > 0 ? `+${skierTypeModifier}` : skierTypeModifier} {t.common.type}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-mute hidden sm:block mt-0.5" />
                  <ChevronDown className="w-3.5 h-3.5 text-mute sm:hidden" />
                </div>

                {/* Node 2: Adjusted Code */}
                <div className="sm:col-span-2 p-2.5 rounded-lg bg-parchment border border-hairline text-center">
                  <div className="text-[10px] font-mono text-mute">{t.result.stepAdjusted}</div>
                  <div className="font-mono text-sm font-bold text-ink mt-0.5">{formatSkierCode(adjustedCode, t.common.code)}</div>
                  <div className="text-[10px] text-mute truncate mt-0.5">
                    {ageModifier !== 0 ? `${t.result.ageShort} ${ageModifier}` : t.result.standardAge}
                  </div>
                </div>

                {/* Arrow 2 */}
                <div className="sm:col-span-1 flex flex-col items-center justify-center py-1 sm:py-0">
                  <span className="text-[10px] font-mono font-semibold text-primary truncate max-w-[80px]">
                    {t.result.bslShort}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-mute hidden sm:block mt-0.5" />
                  <ChevronDown className="w-3.5 h-3.5 text-mute sm:hidden" />
                </div>

                {/* Node 3: Target DIN */}
                <div className="sm:col-span-1 p-2.5 rounded-lg bg-parchment border-2 border-primary text-center">
                  <div className="text-[10px] font-mono text-ink font-semibold">{t.result.stepResult}</div>
                  <div className="font-mono text-sm font-extrabold text-primary mt-0.5">{din.toFixed(2)}</div>
                  <div className="text-[9px] font-mono text-ink uppercase font-semibold">{t.common.din}</div>
                </div>
              </div>
            </div>

            {/* Detailed Trace List */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-parchment border border-hairline text-ink flex items-center justify-center shrink-0 font-mono text-[10px]">1</span>
                <div>
                  <span className="text-ink font-medium">{t.result.baselineCode}</span>
                  <p className="text-mute mt-0.5">{t.result.baselineDesc} <strong className="text-ink font-medium">{formatSkierCode(baselineCode, t.common.code)}</strong>.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-parchment border border-hairline text-ink flex items-center justify-center shrink-0 font-mono text-[10px]">2</span>
                <div>
                  <span className="text-ink font-medium">{t.result.skierTypeModifier}</span>
                  <p className="text-mute mt-0.5">{t.result.skierTypeDesc} <strong className="text-ink font-medium">{skierTypeModifier > 0 ? '+' : ''}{skierTypeModifier} {stepWord(skierTypeModifier)}</strong>.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-parchment border border-hairline text-ink flex items-center justify-center shrink-0 font-mono text-[10px]">3</span>
                <div>
                  <span className="text-ink font-medium">{t.result.ageModifier}</span>
                  <p className="text-mute mt-0.5">{t.result.ageDesc} <strong className="text-ink font-medium">{ageModifier < 0 ? ageModifier : '0'} {stepWord(ageModifier)}</strong> → {t.result.finalCode2} <strong className="text-ink font-medium">{formatSkierCode(adjustedCode, t.common.code)}</strong>.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-parchment border border-hairline text-ink flex items-center justify-center shrink-0 font-mono text-[10px]">4</span>
                <div>
                  <span className="text-ink font-medium">{t.result.matrixIntersection}</span>
                  <p className="text-mute mt-0.5">{formatSkierCode(adjustedCode, t.common.code)} {t.result.matrixDesc} {bslRangeLabel} {t.result.matrixYields} <strong className="text-ink font-medium">{din.toFixed(2)} {t.common.din}</strong>.</p>
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Safety & Warning Alerts */}
      {notes.length > 0 && (
        <div className={cn(
          "p-4 rounded-xl border flex gap-3 text-xs",
          warningLevel === 'caution' ? "bg-amber-500/10 border-amber-500/30 text-amber-800 dark:text-amber-200" :
          warningLevel === 'warning' ? "bg-red-500/10 border-red-500/30 text-red-800 dark:text-red-200" :
          "bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200"
        )}>
          {warningLevel === 'caution' || warningLevel === 'warning' ? (
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500 dark:text-amber-400" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500 dark:text-emerald-400" />
          )}
          <ul className="space-y-1">
            {notes.map((note, i) => <li key={i}>{renderNote(note, t)}</li>)}
          </ul>
        </div>
      )}

      {/* Workshop Technician Setup Card Modal */}
      {profile && (
        <TechnicianSlipModal
          isOpen={isTechSlipOpen}
          onClose={() => setIsTechSlipOpen(false)}
          profile={profile}
          result={result}
          lang={lang}
        />
      )}
    </div>
  );
}
