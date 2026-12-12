import { useState, useEffect } from 'react';
import type { SkierProfile, DinResult } from '../../engine/types';
import { calculateDin, formatSkierCode } from '../../engine/din-engine';
import {
  PrinterIcon as Printer,
  XIcon as X,
  ChevronDownIcon as ChevronDown,
  ChevronUpIcon as ChevronUp,
} from '../ui/Icons';
import { getCalcUi } from '../../i18n/client-ui';

export interface SavedSkier {
  id: string;
  name: string;
  profile: SkierProfile;
  result: DinResult;
}

interface FamilyManagerProps {
  currentProfile: SkierProfile;
  onLoadProfile: (profile: SkierProfile) => void;
  lang?: string;
}

function createDefaultFamily(defaultName: string): SavedSkier[] {
  const defaultProfile: SkierProfile = {
    weightKg: 75,
    heightCm: 178,
    weightLbs: 165,
    heightInches: 70,
    unitSystem: 'imperial',
    age: 30,
    skierType: 'II',
    bslMm: 305,
  };
  return [
    {
      id: 'skier-1',
      name: defaultName,
      profile: defaultProfile,
      result: calculateDin(defaultProfile),
    },
  ];
}

export function FamilyManager({ currentProfile, onLoadProfile, lang = 'en' }: FamilyManagerProps) {
  const t = getCalcUi(lang);
  const [skiers, setSkiers] = useState<SavedSkier[]>(() => createDefaultFamily(t.family.defaultSkierName));
  const [activeId, setActiveId] = useState<string>('skier-1');
  const [newSkierName, setNewSkierName] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [showRosterModal, setShowRosterModal] = useState(false);
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);

  // Load from LocalStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('din_family_profiles');
      if (stored) {
        const parsed = JSON.parse(stored) as SavedSkier[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSkiers(parsed);
          setActiveId(parsed[0].id);
        }
      }
    } catch {
      // Fallback
    }
  }, []);

  const saveToStorage = (updated: SavedSkier[]) => {
    setSkiers(updated);
    try {
      localStorage.setItem('din_family_profiles', JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  const handleSelect = (skier: SavedSkier) => {
    setActiveId(skier.id);
    onLoadProfile(skier.profile);
  };

  const handleSaveCurrent = () => {
    const calculatedResult = calculateDin(currentProfile);
    const updated = skiers.map(s => {
      if (s.id === activeId) {
        return {
          ...s,
          profile: { ...currentProfile },
          result: calculatedResult,
        };
      }
      return s;
    });
    saveToStorage(updated);
  };

  const handleAddSkier = () => {
    if (!newSkierName.trim()) return;
    const newId = `skier-${Date.now()}`;
    const calculatedResult = calculateDin(currentProfile);
    const newEntry: SavedSkier = {
      id: newId,
      name: newSkierName.trim(),
      profile: { ...currentProfile },
      result: calculatedResult,
    };
    const updated = [...skiers, newEntry];
    saveToStorage(updated);
    setActiveId(newId);
    setNewSkierName('');
    setIsAdding(false);
  };

  const handleDeleteSkier = (id: string) => {
    if (skiers.length <= 1) return;
    const updated = skiers.filter(s => s.id !== id);
    saveToStorage(updated);
    if (activeId === id) {
      setActiveId(updated[0].id);
      onLoadProfile(updated[0].profile);
    }
  };

  const activeSkier = skiers.find(s => s.id === activeId) || skiers[0];

  return (
    <div className="space-y-3">
      {/* Compact Top Bar */}
      <div className="flex items-center justify-between gap-2.5 p-2.5 sm:p-3.5 rounded-xl bg-parchment border border-hairline">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <span className="text-xs font-bold font-mono" aria-hidden="true">👥</span>
          </div>
          <div className="min-w-0">
            <span className="text-xs font-bold text-ink block truncate">
              {t.family.title}
            </span>
            <span className="hidden sm:block text-[10px] text-mute font-mono">
              {t.family.savedLocally.replace('{count}', String(skiers.length))}
            </span>
            <span className="sm:hidden text-[10px] text-mute font-mono block truncate">
              {activeSkier.name} · {t.common.din} {activeSkier.result.din.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Mobile Collapsible Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileExpanded((prev) => !prev)}
          aria-expanded={isMobileExpanded}
          aria-controls="family-manager-panel"
          className="sm:hidden shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-hairline bg-canvas text-[11px] font-semibold text-ink cursor-pointer"
        >
          <span>{t.family.manage} ({skiers.length})</span>
          {isMobileExpanded ? <ChevronUp className="w-3.5 h-3.5 text-mute" /> : <ChevronDown className="w-3.5 h-3.5 text-mute" />}
        </button>

        {/* Desktop Action Buttons */}
        <div className="hidden sm:flex items-center gap-2 w-auto">
          <button
            type="button"
            onClick={handleSaveCurrent}
            className="px-3 py-1.5 rounded-lg border border-hairline bg-canvas hover:border-primary/50 text-[11px] font-semibold text-ink cursor-pointer transition-colors"
          >
            {t.family.updateActive}
          </button>
          <button
            type="button"
            onClick={() => setShowRosterModal(true)}
            className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-canvas text-[11px] font-bold cursor-pointer hover:bg-accent-hover transition-colors"
          >
            <Printer className="w-3 h-3" />
            <span>{t.family.printRoster}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Panel on Mobile / Always Visible on Desktop */}
      <div
        id="family-manager-panel"
        className={isMobileExpanded ? 'block space-y-3' : 'hidden sm:block space-y-3'}
      >
        {/* Mobile Action Buttons */}
        <div className="flex sm:hidden items-center gap-2 w-full">
          <button
            type="button"
            onClick={handleSaveCurrent}
            className="flex-1 px-3 py-1.5 rounded-lg border border-hairline bg-canvas hover:border-primary/50 text-[11px] font-semibold text-ink cursor-pointer transition-colors"
          >
            {t.family.updateActive}
          </button>
          <button
            type="button"
            onClick={() => setShowRosterModal(true)}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-canvas text-[11px] font-bold cursor-pointer hover:bg-accent-hover transition-colors"
          >
            <Printer className="w-3 h-3" />
            <span>{t.family.printRoster}</span>
          </button>
        </div>

        {/* Skier Profile Pills / Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {skiers.map(skier => {
            const isActive = skier.id === activeId;
            return (
              <div
                key={skier.id}
                className={`shrink-0 flex items-center gap-1 rounded-xl text-xs font-medium transition-all border ${
                  isActive
                    ? 'bg-ink text-canvas border-ink shadow-sm'
                    : 'bg-canvas text-ink border-hairline hover:border-primary/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => handleSelect(skier)}
                  className="flex items-center gap-2 px-3 py-2 cursor-pointer"
                >
                  <span className="font-semibold">{skier.name}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                      isActive ? 'bg-canvas/20 text-canvas' : 'bg-parchment text-mute border border-hairline'
                    }`}
                  >
                    {t.common.din} {skier.result.din.toFixed(1)}
                  </span>
                </button>
                {skiers.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleDeleteSkier(skier.id)}
                    className={`mr-2 p-1 rounded-full hover:bg-white/20 transition-colors cursor-pointer ${
                      isActive ? 'text-canvas' : 'text-mute hover:text-ink'
                    }`}
                    aria-label={t.family.removeSkier}
                    title={t.family.removeSkier}
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}

          {isAdding ? (
            <div className="shrink-0 flex items-center gap-1.5 bg-canvas border border-primary px-2 py-1 rounded-xl">
              <input
                type="text"
                value={newSkierName}
                onChange={(e) => setNewSkierName((e.target as HTMLInputElement).value)}
                placeholder={t.family.namePlaceholder}
                className="px-2 py-0.5 text-xs bg-transparent text-ink focus:outline-none w-28"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddSkier();
                  if (e.key === 'Escape') setIsAdding(false);
                }}
              />
              <button
                type="button"
                onClick={handleAddSkier}
                className="px-2 py-0.5 rounded bg-primary text-canvas text-xs font-bold cursor-pointer"
              >
                {t.family.save}
              </button>
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                aria-label={t.family.cancel}
                className="p-0.5 text-mute hover:text-ink cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsAdding(true)}
              className="shrink-0 flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-primary bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-colors cursor-pointer"
            >
              <span>{t.family.addSkier}</span>
            </button>
          )}
        </div>
      </div>

      {/* Printable Family Roster Modal */}
      {showRosterModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/75 backdrop-blur-sm"
          onClick={() => setShowRosterModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="family-roster-title"
        >
          <div
            className="relative w-full max-w-2xl bg-canvas border border-hairline rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-hairline bg-parchment/60">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                <h3 id="family-roster-title" className="text-sm font-bold text-ink uppercase font-mono tracking-tight">
                  {t.family.rosterTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowRosterModal(false)}
                aria-label={t.common.close}
                className="p-1.5 rounded-full hover:bg-hairline text-mute hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <p className="text-xs text-mute leading-relaxed">
                {t.family.rosterDesc}
              </p>

              <div className="border border-hairline rounded-xl overflow-x-auto bg-parchment">
                <table className="w-full text-left text-xs min-w-[540px]">
                  <thead className="bg-canvas border-b border-hairline text-mute font-mono text-[10px] uppercase">
                    <tr>
                      <th className="p-3">{t.family.colName}</th>
                      <th className="p-3">{t.family.colDin}</th>
                      <th className="p-3">{t.family.colCode}</th>
                      <th className="p-3">{t.family.colAbility}</th>
                      <th className="p-3">{t.family.colBsl}</th>
                      <th className="p-3">{t.family.colBody}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline">
                    {skiers.map((skier) => (
                      <tr key={skier.id} className="hover:bg-canvas/50">
                        <td className="p-3 font-semibold text-ink">{skier.name}</td>
                        <td className="p-3 font-mono font-bold text-primary">{skier.result.din.toFixed(2)}</td>
                        <td className="p-3 font-mono text-ink">{formatSkierCode(skier.result.adjustedCode, t.common.code)}</td>
                        <td className="p-3 text-ink">{t.common.type} {skier.profile.skierType}</td>
                        <td className="p-3 font-mono text-ink">{skier.profile.bslMm} {t.common.mm}</td>
                        <td className="p-3 text-mute">
                          {Math.round(skier.profile.weightKg)} {t.common.kg} · {Math.round(skier.profile.heightCm ?? 178)} {t.common.cm}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20 text-[11px] text-mute leading-relaxed">
                {t.family.rosterNotice}
              </div>
            </div>

            <div className="flex items-center justify-between px-6 py-4 border-t border-hairline bg-parchment/60">
              <span className="text-xs font-mono text-mute">
                dincalculatorpro.com · ISO 11088:2023
              </span>
              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-canvas text-xs font-bold hover:bg-accent-hover transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{t.family.printTable}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
