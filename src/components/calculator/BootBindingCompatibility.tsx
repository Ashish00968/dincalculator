import { useState } from 'react';
import { Card, CardContent } from '../ui/Card';
import {
  CheckCircle2Icon as CheckCircle2,
  AlertTriangleIcon as AlertTriangle,
  ShieldAlertIcon as ShieldAlert,
  HelpCircleIcon as HelpCircle
} from '../ui/Icons';
import { evaluateCompatibility } from '../../data/compatibility';
import { getToolsUi } from '../../i18n/tools-ui';

export function BootBindingCompatibility({ lang = 'en' }: { lang?: string }) {
  const t = getToolsUi(lang).compat;
  const [bootType, setBootType] = useState('gripwalk');
  const [bindingType, setBindingType] = useState('alpine_only');

  const result = evaluateCompatibility(bootType, bindingType);
  const rule = t.rules[result.ruleKey] || {
    badge: 'Check Specification',
    summary: 'Custom configuration.',
    detail: 'Please consult your ski workshop technician.',
    action: 'Verify with shop tech.',
  };

  const statusColors = {
    safe: {
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/30',
      text: 'text-emerald-600 dark:text-emerald-400',
      icon: CheckCircle2,
    },
    warning: {
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/30',
      text: 'text-amber-800 dark:text-amber-400',
      icon: AlertTriangle,
    },
    danger: {
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/30',
      text: 'text-rose-700 dark:text-rose-400',
      icon: ShieldAlert,
    },
  }[result.status];

  const StatusIcon = statusColors.icon;

  return (
    <Card className="border-hairline bg-canvas overflow-hidden">
      <CardContent className="p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-hairline pb-4 gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <h3 className="text-base font-bold text-ink">
              {t.title}
            </h3>
          </div>
          <span className="text-[11px] font-mono text-mute">
            {t.standardsBadge}
          </span>
        </div>

        <p className="text-xs text-mute leading-relaxed">
          {t.intro}
        </p>

        {/* Dropdown Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Boot Selector */}
          <div className="space-y-1.5">
            <label htmlFor="compat-boot-select" className="text-xs font-semibold text-ink flex items-center justify-between">
              <span>{t.bootLabel}</span>
              <span className="text-[10px] font-mono text-mute">{t.bootSpec}</span>
            </label>
            <select
              id="compat-boot-select"
              value={bootType}
              onChange={(e) => setBootType((e.target as HTMLSelectElement).value)}
              className="w-full px-3 py-2.5 rounded-xl border border-hairline bg-parchment text-xs font-medium text-ink focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              {Object.entries(t.bootOptions).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Binding Selector */}
          <div className="space-y-1.5">
            <label htmlFor="compat-binding-select" className="text-xs font-semibold text-ink flex items-center justify-between">
              <span>{t.bindingLabel}</span>
              <span className="text-[10px] font-mono text-mute">{t.bindingSpec}</span>
            </label>
            <select
              id="compat-binding-select"
              value={bindingType}
              onChange={(e) => setBindingType((e.target as HTMLSelectElement).value)}
              className="w-full px-3 py-2.5 rounded-xl border border-hairline bg-parchment text-xs font-medium text-ink focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              {Object.entries(t.bindingOptions).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Diagnostic Output Panel */}
        <div className={`p-5 rounded-xl border ${statusColors.border} ${statusColors.bg} space-y-3 transition-all`}>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <StatusIcon className={`w-5 h-5 ${statusColors.text} shrink-0`} />
              <span className={`text-sm font-bold ${statusColors.text}`}>
                {rule.badge}
              </span>
            </div>
            <span className="text-[10px] font-mono text-mute uppercase tracking-wider">
              {t.diagnosisLabel}
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold text-ink">
              {rule.summary}
            </p>
            <p className="text-xs text-mute leading-relaxed">
              {rule.detail}
            </p>
          </div>

          <div className="pt-2 border-t border-hairline/60 flex items-start gap-2 text-xs">
            <span className="font-semibold text-ink shrink-0">{t.requiredAction}</span>
            <span className="text-mute">{rule.action}</span>
          </div>
        </div>

        {/* Tip Box */}
        <div className="p-3.5 rounded-lg bg-parchment border border-hairline flex items-start gap-2.5 text-xs text-mute">
          <HelpCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-ink font-semibold">{t.tipBold}</strong> {t.tipBody}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
