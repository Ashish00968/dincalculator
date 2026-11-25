import { useState } from 'react';
import bindings from '../../data/bindings.json';
import { getToolsUi } from '../../i18n/tools-ui';
import { CheckCircle2Icon, AlertTriangleIcon, InfoIcon } from '../ui/Icons';

interface BindingCheckerProps {
  din: number;
  lang?: string;
}

const SOLE_LABELS: Record<string, string> = {
  alpine: 'Alpine',
  gripwalk: 'GripWalk',
  wtr: 'WTR',
  touring: 'Touring',
};

export function BindingChecker({ din, lang = 'en' }: BindingCheckerProps) {
  const t = getToolsUi(lang).bindingChecker;
  const [selectedModel, setSelectedModel] = useState<string>('');

  const currentBinding = bindings.find((b) => `${b.brand} ${b.model}` === selectedModel);

  let status: 'optimal' | 'marginal' | 'incompatible' | 'none' = 'none';
  let message = '';

  if (currentBinding) {
    const fmt = (tpl: string) =>
      tpl
        .replace('{din}', din.toFixed(2))
        .replace('{min}', String(currentBinding.dinMin))
        .replace('{max}', String(currentBinding.dinMax));

    if (din < currentBinding.dinMin) {
      status = 'incompatible';
      message = fmt(t.belowMin);
    } else if (din > currentBinding.dinMax) {
      status = 'incompatible';
      message = fmt(t.exceedsMax);
    } else {
      const range = currentBinding.dinMax - currentBinding.dinMin;
      const lowerThird = currentBinding.dinMin + range * 0.2;
      const upperThird = currentBinding.dinMax - range * 0.2;

      if (din >= lowerThird && din <= upperThird) {
        status = 'optimal';
        message = fmt(t.optimal);
      } else {
        status = 'marginal';
        message = fmt(t.marginal);
      }
    }
  }

  return (
    <div className="p-4 rounded-xl bg-parchment border border-hairline space-y-3">
      <div className="flex items-center justify-between">
        <label htmlFor="binding-model-select" className="text-xs font-semibold text-ink flex items-center gap-1.5">
          <InfoIcon className="w-3.5 h-3.5 text-primary" />
          <span>{t.title}</span>
        </label>
        <span className="text-[10px] font-mono text-mute">
          {bindings.length} {t.verifiedSuffix}
        </span>
      </div>

      <select
        id="binding-model-select"
        value={selectedModel}
        onChange={(e) => setSelectedModel((e.target as HTMLSelectElement).value)}
        className="w-full bg-input border border-hairline rounded-lg px-3 py-2.5 text-ink text-base sm:text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all font-sans cursor-pointer"
      >
        <option value="">{t.selectPlaceholder}</option>
        {bindings.map((b) => (
          <option key={`${b.brand}-${b.model}`} value={`${b.brand} ${b.model}`}>
            {b.brand} {b.model} (DIN {b.dinMin}–{b.dinMax})
          </option>
        ))}
      </select>

      {status !== 'none' && currentBinding && (
        <div
          className={`p-3 rounded-lg border text-xs flex items-start gap-2.5 transition-all ${
            status === 'optimal'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
              : status === 'marginal'
              ? 'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300'
              : 'bg-red-500/10 border-red-500/30 text-red-700 dark:text-red-300'
          }`}
        >
          {status === 'optimal' ? (
            <CheckCircle2Icon className="w-4 h-4 shrink-0 text-emerald-500 mt-0.5" />
          ) : (
            <AlertTriangleIcon className="w-4 h-4 shrink-0 text-amber-500 mt-0.5" />
          )}
          <div className="space-y-2 flex-1">
            <p className="font-medium leading-relaxed">{message}</p>
            <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
              <span className="text-mute">{t.compatibleSoles}</span>
              {(currentBinding.soleCompatibility || []).map((sole) => (
                <span
                  key={sole}
                  className="px-1.5 py-0.5 rounded bg-input border border-hairline text-ink"
                >
                  {SOLE_LABELS[sole] || sole}
                </span>
              ))}
              {currentBinding.afdType && (
                <span className="text-mute ml-1">
                  · {t.afdLabel} <strong className="text-ink font-normal">{currentBinding.afdType}</strong>
                </span>
              )}
            </div>
            <p className="text-[11px] opacity-85 flex flex-wrap items-center gap-2">
              <span>{currentBinding.notes}</span>
              {currentBinding.guideUrl && (
                <a
                  href={currentBinding.guideUrl}
                  className="underline font-semibold text-primary hover:opacity-80"
                >
                  {t.guideLink} →
                </a>
              )}
              <a
                href={currentBinding.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:opacity-100"
              >
                {t.specsLink}
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
