import { useState, useEffect } from 'react';
import type { SkierProfile, SkierTypeCode, UnitSystem } from '../../engine/types';
import { Slider } from '../ui/Slider';
import { imperialToMetric } from '../../engine/din-engine';
import { cn } from '../../utils/cn';
import { BslModal } from './BslModal';
import { Toggle } from '../ui/Toggle';
import { HelpCircleIcon as HelpCircle, ChevronRightIcon as ChevronRight, Settings2Icon as Settings2 } from '../ui/Icons';
import { getCalcUi } from '../../i18n/client-ui';
import { clamp } from './calculator-state';

interface InputFormProps {
  unitSystem: UnitSystem;
  profile: SkierProfile;
  onUnitChange?: (unit: UnitSystem) => void;
  onProfileChange: (profile: SkierProfile) => void;
  lang?: string;
  isCompact?: boolean;
}

type DraftFieldKey = 'weight' | 'heightCm' | 'age' | 'bsl';

export function InputForm({ unitSystem, profile, onUnitChange, onProfileChange, lang = 'en', isCompact = false }: InputFormProps) {
  const t = getCalcUi(lang);
  const [isBslModalOpen, setIsBslModalOpen] = useState<boolean>(false);
  const [isAdvancedMode, setIsAdvancedMode] = useState<boolean>(
    profile.skierType === '-I' || profile.skierType === 'III+'
  );
  const [draftField, setDraftField] = useState<{ key: DraftFieldKey; raw: string } | null>(null);

  useEffect(() => {
    if (profile.skierType === '-I' || profile.skierType === 'III+') {
      setIsAdvancedMode(true);
    }
  }, [profile.skierType]);

  const isImperial = unitSystem === 'imperial';

  const weightVal = isImperial
    ? Math.round(profile.weightLbs ?? profile.weightKg / 0.45359237)
    : Math.round(profile.weightKg * 10) / 10;

  const totalInches = Math.round(profile.heightInches ?? (profile.heightCm ?? 178) / 2.54);
  const heightFtVal = Math.min(7, Math.max(3, Math.floor(totalInches / 12)));
  const heightInVal = totalInches % 12;
  const heightCmVal = Math.round(profile.heightCm ?? 178);
  const ageVal = Math.round(profile.age);
  const bslVal = Math.round(profile.bslMm);

  const commitWeight = (nextWeight: number) => {
    if (!Number.isFinite(nextWeight)) return;
    if (isImperial) {
      const clampedLbs = clamp(Math.round(nextWeight), 20, 300);
      const metric = imperialToMetric(clampedLbs, heightFtVal, heightInVal);
      onProfileChange({
        ...profile,
        weightLbs: clampedLbs,
        weightKg: metric.weightKg,
        heightCm: metric.heightCm,
        heightInches: metric.totalInches,
        unitSystem: 'imperial',
      });
    } else {
      const clampedKg = clamp(Math.round(nextWeight * 10) / 10, 10, 140);
      onProfileChange({
        ...profile,
        weightKg: clampedKg,
        weightLbs: undefined,
        heightInches: undefined,
        unitSystem: 'metric',
      });
    }
  };

  const commitImperialHeight = (nextFt: number, nextIn: number) => {
    const metric = imperialToMetric(weightVal, nextFt, nextIn);
    onProfileChange({
      ...profile,
      weightLbs: weightVal,
      weightKg: metric.weightKg,
      heightCm: metric.heightCm,
      heightInches: metric.totalInches,
      unitSystem: 'imperial',
    });
  };

  const commitHeightCm = (nextCm: number) => {
    if (!Number.isFinite(nextCm)) return;
    const clampedCm = clamp(Math.round(nextCm), 100, 220);
    onProfileChange({
      ...profile,
      heightCm: clampedCm,
      weightLbs: undefined,
      heightInches: undefined,
      unitSystem: 'metric',
    });
  };

  const commitAge = (nextAge: number) => {
    if (!Number.isFinite(nextAge)) return;
    const clampedAge = clamp(Math.round(nextAge), 2, 120);
    onProfileChange({
      ...profile,
      age: clampedAge,
    });
  };

  const commitSkierType = (nextType: SkierTypeCode) => {
    onProfileChange({
      ...profile,
      skierType: nextType,
    });
  };

  const commitBsl = (nextBsl: number) => {
    if (!Number.isFinite(nextBsl)) return;
    const boundedBsl = clamp(Math.round(nextBsl), 100, 500);
    onProfileChange({
      ...profile,
      bslMm: boundedBsl,
    });
  };

  const handleDraftChange = (key: DraftFieldKey, raw: string, commitFn: (val: number) => void, minValid = 1) => {
    setDraftField({ key, raw });
    if (raw.trim() === '') return;
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed >= minValid) {
      commitFn(parsed);
    }
  };

  const handleDraftBlur = (key: DraftFieldKey, commitFn: (val: number) => void) => {
    if (draftField?.key === key) {
      const parsed = Number(draftField.raw);
      if (draftField.raw.trim() !== '' && Number.isFinite(parsed)) {
        commitFn(parsed);
      }
      setDraftField(null);
    }
  };

  const SKIER_TYPE_ITEMS: { code: SkierTypeCode; title: string; desc: string; detail: string }[] = [
    { code: '-I', ...t.skierType.minusI },
    { code: 'I', ...t.skierType.I },
    { code: 'II', ...t.skierType.II },
    { code: 'III', ...t.skierType.III },
    { code: 'III+', ...t.skierType.IIIplus },
  ];

  return (
    <div className={isCompact ? 'space-y-3' : 'space-y-6'}>
      {/* Mode Toggle */}
      {!isCompact && (
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-parchment p-1 rounded-full border border-hairline">
            <button
              type="button"
              onClick={() => setIsAdvancedMode(false)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all cursor-pointer",
                !isAdvancedMode ? "bg-canvas text-ink shadow-sm" : "text-mute hover:text-ink"
              )}
            >
              {t.form.basic}
            </button>
            <button
              type="button"
              onClick={() => setIsAdvancedMode(true)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all cursor-pointer flex items-center gap-1.5",
                isAdvancedMode ? "bg-canvas text-ink shadow-sm" : "text-mute hover:text-ink"
              )}
            >
              <Settings2 className="w-4 h-4" />
              {t.form.advanced}
            </button>
          </div>
        </div>
      )}

      {/* Mobile-First Unit Switcher */}
      {onUnitChange && (
        <div className="flex items-center justify-between gap-2 p-3 sm:p-3.5 bg-input/80 rounded-2xl border border-hairline shadow-sm">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse shrink-0" />
            <span className="text-xs font-bold text-ink uppercase tracking-wider font-mono truncate">
              {isImperial ? t.form.unitImperialBadge : t.form.unitMetricBadge}
            </span>
          </div>
          <Toggle
            value={unitSystem}
            onChange={(val) => onUnitChange(val as UnitSystem)}
            options={[
              { value: 'imperial', label: t.form.imperial },
              { value: 'metric', label: t.form.metric },
            ]}
          />
        </div>
      )}

      {/* Physical Parameters Card */}
      <div className={isCompact ? 'store-utility-card !p-3.5 space-y-3' : 'store-utility-card space-y-6'}>
        {!isCompact && (
          <div className="flex items-center justify-between border-b border-hairline pb-3">
            <span className="text-sm font-semibold text-ink">{t.form.physicalDimensions}</span>
            <span className="text-xs text-mute font-mono">{t.form.isoStep}</span>
          </div>
        )}

        <div className={isCompact ? 'space-y-2.5' : 'space-y-6'}>
        {/* Weight */}
        <div className={isCompact ? 'flex items-center justify-between gap-2' : ''}>
          <div className={isCompact ? 'flex items-center justify-between w-full gap-2' : 'flex justify-between items-center mb-2.5'}>
            <label htmlFor="calc-weight-input" className="text-ink font-semibold text-xs tracking-wide">
              {t.calc.weight}
            </label>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => commitWeight(weightVal - (isImperial ? 5 : 1))}
                aria-label={t.aria.decreaseWeight}
                className="w-11 h-11 rounded-lg bg-parchment hover:bg-input border border-hairline flex items-center justify-center text-ink text-base font-bold transition-all active:scale-95 touch-manipulation cursor-pointer select-none"
              >
                −
              </button>
              <input
                id="calc-weight-input"
                type="number"
                inputMode="decimal"
                aria-label={`${t.calc.weight} (${isImperial ? t.common.lbs : t.common.kg})`}
                value={draftField?.key === 'weight' ? draftField.raw : weightVal}
                onChange={(e) => handleDraftChange('weight', e.currentTarget.value, commitWeight, isImperial ? 20 : 10)}
                onBlur={() => handleDraftBlur('weight', commitWeight)}
                className="w-16 h-11 bg-input border border-hairline rounded-lg px-2 text-ink font-semibold text-center numeric-readout text-base focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all font-mono"
              />
              <button
                type="button"
                onClick={() => commitWeight(weightVal + (isImperial ? 5 : 1))}
                aria-label={t.aria.increaseWeight}
                className="w-11 h-11 rounded-lg bg-parchment hover:bg-input border border-hairline flex items-center justify-center text-ink text-base font-bold transition-all active:scale-95 touch-manipulation cursor-pointer select-none"
              >
                +
              </button>
              <span className="text-mute text-xs font-mono min-w-[24px] text-right">
                {isImperial ? t.common.lbs : t.common.kg}
              </span>
            </div>
          </div>
          {!isCompact && (
            <Slider
              aria-label={`${t.calc.weight}`}
              value={weightVal}
              onValueChange={commitWeight}
              min={isImperial ? 20 : 10}
              max={isImperial ? 300 : 140}
            />
          )}
          {((isImperial && (weightVal < 22 || weightVal > 286)) || (!isImperial && (weightVal < 10 || weightVal > 130))) && (
            <p className="text-xs text-amber-500 mt-2 font-medium leading-relaxed">
              {t.form.valWeightRange}
            </p>
          )}
        </div>

        {/* Height */}
        <div className={isCompact ? 'flex items-center justify-between gap-2' : ''}>
          <label
            htmlFor={isImperial ? 'calc-height-ft-select' : 'calc-height-cm-input'}
            className={isCompact ? 'text-ink font-semibold text-xs tracking-wide shrink-0' : 'text-ink font-semibold text-xs tracking-wide block mb-2.5'}
          >
            {t.calc.height}
          </label>
          {isImperial ? (
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-2 bg-input border border-hairline rounded-lg px-3 h-11 focus-within:border-accent transition-colors">
                <select
                  id="calc-height-ft-select"
                  aria-label={t.aria.heightFt}
                  value={heightFtVal}
                  onChange={(e) => commitImperialHeight(Number(e.currentTarget.value), heightInVal)}
                  className="w-full h-full bg-transparent text-ink font-semibold text-base focus:outline-none cursor-pointer font-mono"
                >
                  {[3, 4, 5, 6, 7].map((ft) => (
                    <option key={ft} value={ft} className="bg-input text-ink">
                      {ft} {t.common.ft}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2 bg-input border border-hairline rounded-lg px-3 h-11 focus-within:border-accent transition-colors">
                <select
                  id="calc-height-in-select"
                  aria-label={t.aria.heightIn}
                  value={heightInVal}
                  onChange={(e) => commitImperialHeight(heightFtVal, Number(e.currentTarget.value))}
                  className="w-full h-full bg-transparent text-ink font-semibold text-base focus:outline-none cursor-pointer font-mono"
                >
                  {[...Array(12)].map((_, i) => (
                    <option key={i} value={i} className="bg-input text-ink">
                      {i} {t.common.in}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex justify-end items-center mb-2.5 gap-1.5">
                <button
                  type="button"
                  onClick={() => commitHeightCm(heightCmVal - 1)}
                  aria-label={t.aria.decreaseHeight}
                  className="w-11 h-11 rounded-lg bg-parchment hover:bg-input border border-hairline flex items-center justify-center text-ink text-base font-bold transition-all active:scale-95 touch-manipulation cursor-pointer select-none"
                >
                  −
                </button>
                <input
                  id="calc-height-cm-input"
                  type="number"
                  inputMode="numeric"
                  aria-label={`${t.calc.height} (${t.common.cm})`}
                  value={draftField?.key === 'heightCm' ? draftField.raw : heightCmVal}
                  onChange={(e) => handleDraftChange('heightCm', e.currentTarget.value, commitHeightCm, 100)}
                  onBlur={() => handleDraftBlur('heightCm', commitHeightCm)}
                  className="w-16 h-11 bg-input border border-hairline rounded-lg px-2 text-ink font-semibold text-center numeric-readout text-base focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all font-mono"
                />
                <button
                  type="button"
                  onClick={() => commitHeightCm(heightCmVal + 1)}
                  aria-label={t.aria.increaseHeight}
                  className="w-11 h-11 rounded-lg bg-parchment hover:bg-input border border-hairline flex items-center justify-center text-ink text-base font-bold transition-all active:scale-95 touch-manipulation cursor-pointer select-none"
                >
                  +
                </button>
                <span className="text-mute text-xs font-mono min-w-[24px] text-right">{t.common.cm}</span>
              </div>
              {!isCompact && (
                <Slider
                  aria-label={`${t.calc.height}`}
                  value={heightCmVal}
                  onValueChange={commitHeightCm}
                  min={100}
                  max={220}
                />
              )}
              {(heightCmVal < 100 || heightCmVal > 220) && (
                <p className="text-xs text-amber-500 mt-2 font-medium leading-relaxed">
                  {t.form.valHeightRange}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Age */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label htmlFor="calc-age-input" className="text-ink font-semibold text-xs tracking-wide">
              {t.calc.age}
            </label>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => commitAge(ageVal - 1)}
                aria-label={t.aria.decreaseAge}
                className="w-11 h-11 rounded-lg bg-parchment hover:bg-input border border-hairline flex items-center justify-center text-ink text-base font-bold transition-all active:scale-95 touch-manipulation cursor-pointer select-none"
              >
                −
              </button>
              <input
                id="calc-age-input"
                type="number"
                inputMode="numeric"
                aria-label={t.calc.age}
                value={draftField?.key === 'age' ? draftField.raw : ageVal}
                onChange={(e) => handleDraftChange('age', e.currentTarget.value, commitAge, 2)}
                onBlur={() => handleDraftBlur('age', commitAge)}
                min={2}
                max={120}
                className="w-16 h-11 bg-input border border-hairline rounded-lg px-2 text-ink font-semibold text-center numeric-readout text-base focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all font-mono"
              />
              <button
                type="button"
                onClick={() => commitAge(ageVal + 1)}
                aria-label={t.aria.increaseAge}
                className="w-11 h-11 rounded-lg bg-parchment hover:bg-input border border-hairline flex items-center justify-center text-ink text-base font-bold transition-all active:scale-95 touch-manipulation cursor-pointer select-none"
              >
                +
              </button>
              <span className="text-mute text-xs font-mono min-w-[24px] text-right">{t.common.yrs}</span>
            </div>
          </div>
          {(ageVal < 3 || ageVal > 100) && (
            <p className="text-xs text-amber-500 mt-1 mb-2 font-medium leading-relaxed">
              {t.form.valAgeRange}
            </p>
          )}
          <div className="flex gap-2 text-[11px] font-mono mt-2">
            {ageVal < 10 && (
              <span className="inline-flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 dark:text-emerald-400 px-2.5 py-0.5 rounded-full">
                <span>●</span> {t.form.childModifier}
              </span>
            )}
            {ageVal >= 50 && (
              <span className="inline-flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-400 px-2.5 py-0.5 rounded-full">
                <span>●</span> {t.form.seniorModifier}
              </span>
            )}
            {ageVal >= 10 && ageVal < 50 && (
              <span className="text-mute">{t.form.standardAdult}</span>
            )}
          </div>
        </div>
        </div>
      </div>

      <div className={isCompact ? 'space-y-3' : 'space-y-6'}>
      {/* Skier Type Selector */}
      <div className={isCompact ? 'space-y-2' : 'space-y-3'}>
        <div className="flex items-center justify-between px-1">
          <label className="text-sm font-semibold text-ink">
            {t.form.skierTypeClassification}
          </label>
          <a
            href={lang === 'en' ? '/skier-types/' : `/${lang}/skier-types/`}
            className="text-xs text-accent hover:text-accent/80 transition-colors flex items-center gap-1 font-medium"
          >
            <span>{t.form.typeGuide}</span>
            <ChevronRight className="w-3 h-3" />
          </a>
        </div>

        <div className={isCompact ? 'grid grid-cols-3 gap-2' : 'grid gap-2'}>
          {SKIER_TYPE_ITEMS.map((type) => {
            if (!isAdvancedMode && (type.code === '-I' || type.code === 'III+')) return null;
            const isSelected = profile.skierType === type.code;
            return (
              <button
                key={type.code}
                type="button"
                onClick={() => commitSkierType(type.code)}
                className={cn(
                  isCompact
                    ? "w-full flex items-center justify-between p-2.5 rounded-lg border transition-all text-left cursor-pointer select-none"
                    : "w-full flex items-center justify-between p-4 rounded-lg border transition-all text-left cursor-pointer select-none",
                  isSelected
                    ? "bg-canvas border-primary ring-1 ring-primary/20"
                    : "bg-canvas border-hairline hover:border-primary/50"
                )}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      "w-5 h-5 rounded-full border flex items-center justify-center transition-all shrink-0",
                      isSelected ? "border-primary bg-primary" : "border-hairline bg-canvas"
                    )}
                  >
                    {isSelected && <div className="w-2 h-2 rounded-full bg-canvas" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={isCompact ? "text-xs font-semibold text-ink" : "text-base font-semibold text-ink"}>
                        {type.title}
                      </span>
                      {!isCompact && (
                        <span className="text-sm text-mute font-normal">
                          — {type.desc}
                        </span>
                      )}
                    </div>
                    {!isCompact && (
                      <p className="text-xs text-mute mt-1.5 flex items-start gap-1">
                        <span className="font-semibold text-ink/75 shrink-0">{t.form.whoThisIsFor}</span>
                        <span>{type.detail}</span>
                      </p>
                    )}
                  </div>
                </div>

                {!isCompact && (
                  <div className="hidden sm:block">
                    <span className="text-xs text-mute bg-parchment px-2 py-1 rounded">
                      {type.code}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Boot Sole Length (BSL) Card — Direct Numeric Input in both Basic and Advanced Modes */}
      <div className={isCompact ? 'store-utility-card !p-3.5 space-y-2' : 'store-utility-card space-y-4'}>
        <div className="flex justify-between items-center gap-2">
          <div>
            <label htmlFor="calc-bsl-input" className="text-sm font-semibold text-ink block">
              {t.calc.bsl}
            </label>
            {!isCompact && <span className="text-xs text-mute mt-1 block">{t.form.bslStamped}</span>}
          </div>
          <button
            type="button"
            onClick={() => setIsBslModalOpen(true)}
            className="inline-flex items-center gap-1 text-xs text-accent hover:text-accent/80 transition-colors font-medium cursor-pointer shrink-0"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t.form.bslFinder}</span>
          </button>
        </div>

        <div className="mt-2 space-y-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => commitBsl(bslVal - 5)}
              aria-label={t.aria.decreaseBsl}
              className="w-11 h-11 rounded-lg bg-parchment hover:bg-input border border-hairline flex items-center justify-center text-ink text-base font-bold transition-all active:scale-95 touch-manipulation cursor-pointer select-none"
            >
              −
            </button>
            <input
              id="calc-bsl-input"
              type="number"
              inputMode="numeric"
              aria-label={`${t.calc.bsl} (${t.common.mm})`}
              value={draftField?.key === 'bsl' ? draftField.raw : bslVal}
              onChange={(e) => handleDraftChange('bsl', e.currentTarget.value, commitBsl, 100)}
              onBlur={() => handleDraftBlur('bsl', commitBsl)}
              min={200}
              max={400}
              className="flex-1 h-11 bg-input border border-hairline rounded-lg px-4 text-ink text-center text-xl font-semibold focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all font-mono"
            />
            <button
              type="button"
              onClick={() => commitBsl(bslVal + 5)}
              aria-label={t.aria.increaseBsl}
              className="w-11 h-11 rounded-lg bg-parchment hover:bg-input border border-hairline flex items-center justify-center text-ink text-base font-bold transition-all active:scale-95 touch-manipulation cursor-pointer select-none"
            >
              +
            </button>
            <span className="text-mute font-mono text-sm min-w-[28px]">{t.common.mm}</span>
          </div>

          {!isAdvancedMode && !isCompact && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsBslModalOpen(true)}
                className="px-4 py-2 bg-primary text-canvas rounded-full text-xs sm:text-sm font-medium hover:scale-[0.98] transition-transform cursor-pointer self-start sm:self-auto"
              >
                {t.form.estimateFromShoeSize}
              </button>
            </div>
          )}

          {!isCompact && (
            <p className={cn("text-xs leading-relaxed", bslVal < 220 || bslVal > 360 ? "text-amber-500 font-medium" : "text-mute")}>
              {t.form.valBslNotice}
            </p>
          )}
        </div>

        {/* Quick Presets */}
        {!isCompact && (
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <span className="text-[11px] text-mute mr-1">{t.form.commonPresets}</span>
            {[265, 275, 295, 305, 315, 325, 335].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => commitBsl(preset)}
                className={cn(
                  "px-3 py-1 text-xs rounded-full border transition-all cursor-pointer font-mono",
                  bslVal === preset
                    ? "bg-primary text-canvas border-primary font-medium"
                    : "bg-canvas border-hairline text-ink hover:border-primary/50"
                )}
              >
                {preset}
              </button>
            ))}
          </div>
        )}
      </div>
      </div>

      {/* BSL Finder Modal */}
      <BslModal
        isOpen={isBslModalOpen}
        onClose={() => setIsBslModalOpen(false)}
        onSelectBsl={(bsl) => commitBsl(bsl)}
        lang={lang as any}
      />
    </div>
  );
}
