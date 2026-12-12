import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { InputForm } from './InputForm';
import { ResultDisplay } from './ResultDisplay';
import { FamilyManager } from './FamilyManager';
import { BootBindingCompatibility } from './BootBindingCompatibility';
import { calculateDin, formatSkierCode } from '../../engine/din-engine';
import type { SkierProfile, UnitSystem, DinResult } from '../../engine/types';
import { ShieldAlertIcon as ShieldAlert } from '../ui/Icons';
import { getCalcUi } from '../../i18n/client-ui';
import { trackEvent } from '../../utils/analytics';
import {
  DEFAULT_IMPERIAL_PROFILE,
  convertProfileUnit,
  getDefaultProfile,
  parseCalculatorHash,
  serializeCalculatorHash,
} from './calculator-state';

const MatrixTable = lazy(() => import('./MatrixTable').then(m => ({ default: m.MatrixTable })));

export interface CalculatorAppProps {
  lang?: string;
  isEmbed?: boolean;
  defaultCompact?: boolean;
}

const VALID_CALC_LANGS = new Set(['en', 'de', 'fr', 'it']);

export default function CalculatorApp({
  lang = 'en',
  isEmbed = false,
  defaultCompact = false,
}: CalculatorAppProps) {
  const [activeLang, setActiveLang] = useState<string>(lang);
  const [isCompact, setIsCompact] = useState<boolean>(defaultCompact || isEmbed);
  const [unitSystem, setUnitSystem] = useState<UnitSystem>('imperial');
  const [profile, setProfile] = useState<SkierProfile>(DEFAULT_IMPERIAL_PROFILE);
  const [result, setResult] = useState<DinResult>(() => calculateDin(DEFAULT_IMPERIAL_PROFILE));
  const [hasUserModified, setHasUserModified] = useState(false);
  const [isConsentOpen, setIsConsentOpen] = useState(false);

  const t = getCalcUi(activeLang);

  // Sync prop changes if Astro/parent updates lang
  useEffect(() => {
    if (!isEmbed) {
      setActiveLang(lang);
    }
  }, [lang, isEmbed]);

  // Mount: resolve embed query params, detect unit preference, and parse URL hash
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const search = new URLSearchParams(window.location.search);

    if (isEmbed) {
      const qLang = search.get('lang');
      if (qLang && VALID_CALC_LANGS.has(qLang)) {
        setActiveLang(qLang);
      }
      if (search.get('full') === '1' || search.get('compact') === '0') {
        setIsCompact(false);
      } else if (search.get('compact') === '1' || defaultCompact || isEmbed) {
        setIsCompact(true);
      }
    }

    const detectUnit = (): UnitSystem => {
      if (isEmbed) {
        const qUnits = search.get('units');
        if (qUnits === 'metric' || qUnits === 'imperial') return qUnits;
      } else {
        try {
          const stored = localStorage.getItem('din_unit_preference');
          if (stored === 'imperial' || stored === 'metric') return stored;
        } catch {
          // Ignore storage error
        }
      }
      try {
        const locale = new Intl.Locale(navigator.language);
        const region = locale.region || '';
        return ['US', 'GB', 'LR', 'MM', 'AU'].includes(region) ? 'imperial' : 'metric';
      } catch {
        return 'metric';
      }
    };

    const detectedUnit = detectUnit();

    const applyHashOrDefault = () => {
      const parsed = parseCalculatorHash(window.location.hash, detectedUnit);
      if (parsed) {
        setUnitSystem(parsed.unitSystem);
        setProfile(parsed.profile);
        setHasUserModified(false);
      } else {
        setUnitSystem(detectedUnit);
        setProfile(getDefaultProfile(detectedUnit));
        setHasUserModified(false);
      }
    };

    applyHashOrDefault();

    const onHashChange = () => {
      const parsed = parseCalculatorHash(window.location.hash, detectedUnit);
      if (parsed) {
        setUnitSystem(parsed.unitSystem);
        setProfile(parsed.profile);
        setHasUserModified(false);
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [isEmbed, defaultCompact]);

  // Coordinate sticky mobile DIN bar with #din-consent-banner visibility
  useEffect(() => {
    if (typeof document === 'undefined' || isEmbed) return;
    const banner = document.getElementById('din-consent-banner');
    if (!banner) return;

    const syncBannerState = () => {
      setIsConsentOpen(!banner.classList.contains('hidden'));
    };

    syncBannerState();

    const observer = new MutationObserver(syncBannerState);
    observer.observe(banner, { attributes: true, attributeFilter: ['class'] });

    return () => observer.disconnect();
  }, [isEmbed]);

  const handleUnitChange = (val: string) => {
    const newUnit = val as UnitSystem;
    setUnitSystem(newUnit);
    setProfile((prev) => convertProfileUnit(prev, newUnit));
    setHasUserModified(true);
    if (!isEmbed) {
      try {
        localStorage.setItem('din_unit_preference', newUnit);
      } catch {
        // Ignore storage error
      }
    }
  };

  const handleProfileChange = useCallback((newProfile: SkierProfile) => {
    setProfile(newProfile);
    setHasUserModified(true);
  }, []);

  const handleLoadFamilyProfile = useCallback(
    (loadedProfile: SkierProfile) => {
      const targetUnit = loadedProfile.unitSystem ?? unitSystem;
      setUnitSystem(targetUnit);
      setProfile({ ...loadedProfile, unitSystem: targetUnit });
      setHasUserModified(true);
    },
    [unitSystem]
  );

  // Recalculate DIN & sync URL hash when modified
  useEffect(() => {
    if (profile) {
      const calculatedResult = calculateDin(profile);
      setResult(calculatedResult);

      if (typeof window !== 'undefined' && hasUserModified) {
        const nextHash = serializeCalculatorHash(profile, unitSystem);
        if (window.location.hash !== nextHash) {
          try {
            window.history.replaceState(null, '', nextHash);
          } catch {
            // Ignore SecurityError in opaque-origin sandboxed iframes
          }
        }
      }
    }
  }, [profile, unitSystem, hasUserModified]);

  // Emit consent-gated, PII-free GA4 event after user modifies inputs
  useEffect(() => {
    if (!hasUserModified || isEmbed) return;

    const timer = window.setTimeout(() => {
      trackEvent('din_calculation_completed', {
        unit_system: unitSystem,
        locale: activeLang,
      });
    }, 800);

    return () => window.clearTimeout(timer);
  }, [result, unitSystem, activeLang, hasUserModified, isEmbed]);

  const showStickyMobileBar = Boolean(result && !isCompact && !isEmbed && !isConsentOpen);

  return (
    <div className={!isCompact && !isEmbed ? 'w-full pb-20 lg:pb-0' : 'w-full'}>
      {/* Family & Group Profile Manager (hidden in compact embed mode) */}
      {!isCompact && (
        <div className="mb-6">
          <FamilyManager
            currentProfile={profile}
            onLoadProfile={handleLoadFamilyProfile}
            lang={activeLang}
          />
        </div>
      )}

      {/* Main Grid: Form Inputs + Sticky Live Gauge Result Card */}
      <div className={isCompact ? 'grid grid-cols-1 lg:grid-cols-12 gap-4 relative items-start' : 'grid grid-cols-1 lg:grid-cols-12 gap-8 relative items-start'}>
        <div className="lg:col-span-7 xl:col-span-7 space-y-6">
          <InputForm
            unitSystem={unitSystem}
            profile={profile}
            onUnitChange={handleUnitChange}
            onProfileChange={handleProfileChange}
            lang={activeLang}
            isCompact={isCompact}
          />
        </div>

        <div className="lg:col-span-5 xl:col-span-5 lg:sticky lg:top-24 self-start">
          <ResultDisplay
            result={result}
            profile={profile}
            isExample={!hasUserModified}
            lang={activeLang}
            isCompact={isCompact}
            isEmbed={isEmbed}
          />
        </div>
      </div>

      {/* Boot Sole & Binding Compatibility (hidden in compact embed mode) */}
      {!isCompact && (
        <div className="mt-12">
          <BootBindingCompatibility lang={activeLang as any} />
        </div>
      )}

      {/* ISO Safety Advisory Notice */}
      {isCompact ? (
        <div className="mt-3 p-2.5 rounded-xl bg-parchment border border-hairline flex items-center gap-2.5 text-xs text-mute">
          <ShieldAlert className="w-4 h-4 text-primary shrink-0" />
          <p className="leading-relaxed">{t.footer.compactAdvisory}</p>
        </div>
      ) : (
        <div className="mt-14 p-6 rounded-[18px] bg-parchment border border-hairline flex items-start gap-4">
          <ShieldAlert className="w-6 h-6 text-primary shrink-0 mt-0.5" />
          <div className="text-sm space-y-1">
            <p className="font-semibold text-ink">{t.form.isoCalibrationNotice}</p>
            <p className="leading-relaxed text-mute">
              {t.footer.disclaimer}
            </p>
          </div>
        </div>
      )}

      {/* Full Interactive Matrix Explorer (hidden in compact embed mode) */}
      {!isCompact && (
        <div className="mt-16 mb-8">
          <Suspense fallback={<div className="h-48 rounded-2xl bg-parchment border border-hairline animate-pulse" />}>
            <MatrixTable result={result} lang={activeLang} />
          </Suspense>
        </div>
      )}

      {/* Mobile Sticky Thumb-Bar (Hidden in embed/compact mode and when ConsentBanner is open) */}
      {showStickyMobileBar && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-canvas/95 backdrop-blur-md border-t border-hairline px-4 py-3 shadow-xl">
          <div className="max-w-md mx-auto flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono uppercase text-mute block">{t.sticky.referenceDin}</span>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold font-mono text-primary">{result.din.toFixed(2)}</span>
                <span className="text-xs text-mute font-mono">{formatSkierCode(result.adjustedCode, t.common.code)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('calculator-result');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 py-2 rounded-full bg-primary text-canvas text-xs font-bold shadow hover:opacity-90 transition-all cursor-pointer"
            >
              {t.sticky.seeBreakdown}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
