import { useState, useMemo, useEffect, useRef } from 'react';
import { getBootBrands, getIsoBslBracketLabel, searchBootBsl } from '../../data/boot-bsl';
import { getToolsUi } from '../../i18n/tools-ui';
import { SearchIcon as Search, CheckIcon as Check, RulerIcon as Ruler } from '../ui/Icons';
import { trackEvent } from '../../utils/analytics';

interface BslLookupToolProps {
  lang?: string;
  onSelectBsl?: (bsl: number) => void;
  compact?: boolean;
}

export function BslLookupTool({ lang = 'en', onSelectBsl, compact = false }: BslLookupToolProps) {
  const t = getToolsUi(lang).bsl;
  const brands = useMemo(() => getBootBrands(), []);
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const hasSearchedRef = useRef(false);

  const results = useMemo(
    () => searchBootBsl({ brand: selectedBrand, query: searchTerm }),
    [selectedBrand, searchTerm]
  );

  useEffect(() => {
    if (!hasSearchedRef.current) return;
    const hasQuery = searchTerm.trim().length >= 2;
    const hasBrandFilter = selectedBrand !== 'all';
    if (!hasQuery && !hasBrandFilter) return;

    const actionType =
      hasBrandFilter && hasQuery
        ? 'brand_and_query'
        : hasBrandFilter
          ? 'brand_filter'
          : 'query_search';

    const timer = window.setTimeout(() => {
      trackEvent('bsl_lookup_searched', {
        locale: lang,
        tool_name: 'bsl_lookup',
        action_type: actionType,
      });
    }, 600);

    return () => window.clearTimeout(timer);
  }, [selectedBrand, searchTerm, lang]);

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-ink">
          <Ruler className="w-4 h-4 text-primary shrink-0" />
          <span>{t.mondoLookup}</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <select
            aria-label={t.brandLabel}
            value={selectedBrand}
            onChange={(e) => {
              hasSearchedRef.current = true;
              setSelectedBrand((e.target as HTMLSelectElement).value);
            }}
            className="bg-input border border-hairline rounded-lg px-2.5 py-1.5 text-xs text-ink focus:outline-none focus:border-primary cursor-pointer"
          >
            <option value="all">{t.allBrands}</option>
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>

          <div className="relative w-full sm:w-56">
            <Search className="w-3.5 h-3.5 text-mute absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              aria-label={t.searchPlaceholder}
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onInput={(e) => {
                hasSearchedRef.current = true;
                setSearchTerm((e.target as HTMLInputElement).value);
              }}
              className="w-full bg-input border border-hairline rounded-lg pl-8 pr-2.5 py-1.5 text-xs text-ink focus:outline-none focus:border-primary font-mono"
            />
          </div>
        </div>
      </div>

      <div className={`overflow-x-auto rounded-xl border border-hairline bg-parchment ${compact ? 'max-h-72 overflow-y-auto' : ''}`}>
        <table className="w-full text-xs text-left">
          <thead className="caption-mono bg-input border-b border-hairline text-mute sticky top-0">
            <tr>
              <th className="px-3 py-2.5">{t.brandCol}</th>
              <th className="px-3 py-2.5">{t.mondoSize}</th>
              {!compact && <th className="px-3 py-2.5 hidden sm:table-cell">{t.usMen}</th>}
              {!compact && <th className="px-3 py-2.5 hidden sm:table-cell">{t.usWomen}</th>}
              <th className="px-3 py-2.5">{t.euCol}</th>
              <th className="px-3 py-2.5">{t.isoBracket}</th>
              <th className="px-3 py-2.5 text-right">{t.typicalBsl}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-hairline font-mono">
            {results.length === 0 ? (
              <tr>
                <td colSpan={compact ? 5 : 7} className="px-4 py-6 text-center text-mute font-sans">
                  {t.noResults}
                </td>
              </tr>
            ) : (
              results.map((row) => (
                <tr
                  key={`${row.brand}-${row.series}-${row.mondo}`}
                  onClick={() => onSelectBsl?.(row.bslMm)}
                  className={`transition-colors ${onSelectBsl ? 'hover:bg-input/70 cursor-pointer group' : 'hover:bg-input/40'}`}
                >
                  <td className="px-3 py-2 font-sans">
                    <div className="font-semibold text-ink">{row.brand}</div>
                    <div className="text-[11px] text-mute">{row.series}</div>
                  </td>
                  <td className="px-3 py-2 font-medium text-ink">{row.mondo}</td>
                  {!compact && <td className="px-3 py-2 text-mute hidden sm:table-cell">{row.usMen}</td>}
                  {!compact && <td className="px-3 py-2 text-mute hidden sm:table-cell">{row.usWomen}</td>}
                  <td className="px-3 py-2 text-mute">{row.eu}</td>
                  <td className="px-3 py-2 text-mute text-[11px]">{getIsoBslBracketLabel(row.bslMm)}</td>
                  <td className="px-3 py-2 text-right font-bold text-primary">
                    <span className="inline-flex items-center justify-end gap-1.5">
                      <span>{row.bslMm} mm</span>
                      {onSelectBsl && (
                        <Check className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-emerald-500 transition-opacity" />
                      )}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p className="text-[11px] text-mute leading-relaxed">
        {t.varianceNote}
      </p>
    </div>
  );
}
