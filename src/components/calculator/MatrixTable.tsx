import { useState } from 'react';
import { cn } from '../../utils/cn';
import {
  ISO_11088_MATRIX,
  SKIER_CODES,
  BSL_RANGES,
  SKIER_CODE_BRACKETS,
  formatDinCell,
  formatSkierCode,
  type SkierCodeBracket,
} from '../../engine/din-engine';
import type { DinResult } from '../../engine/types';
import { Toggle } from '../ui/Toggle';
import { TableIcon as Table } from '../ui/Icons';
import { getCalcUi } from '../../i18n/client-ui';

interface MatrixTableProps {
  result: DinResult | null;
  lang?: string;
}

type RowViewMode = 'code' | 'weight_kg' | 'weight_lbs' | 'height_cm' | 'height_ft';

export function MatrixTable({ result, lang = 'en' }: MatrixTableProps) {
  const t = getCalcUi(lang);
  const [viewMode, setViewMode] = useState<RowViewMode>('code');

  const activeRowIndex = result ? SKIER_CODES.indexOf(result.adjustedCode as any) : -1;
  const activeColIndex = result ? BSL_RANGES.findIndex(r => r.label === result.bslRangeLabel) : -1;

  const renderRowHeader = (labelObj: SkierCodeBracket) => {
    switch (viewMode) {
      case 'weight_kg':
        return labelObj.weightKg === '—' ? '—' : `${labelObj.weightKg} ${t.common.kg}`;
      case 'weight_lbs':
        return labelObj.weightLbs === '—' ? '—' : `${labelObj.weightLbs} ${t.common.lbs}`;
      case 'height_cm':
        return labelObj.heightCm === '—' ? '—' : `${labelObj.heightCm} ${t.common.cm}`;
      case 'height_ft':
        return labelObj.heightFt;
      default:
        return formatSkierCode(labelObj.code, t.common.code);
    }
  };

  return (
    <div className="space-y-4">
      {/* Table Top Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Table className="w-4 h-4 text-primary" />
            <h2 className="text-lg font-semibold text-ink">{t.matrix.title}</h2>
          </div>
          <p className="text-xs text-mute mt-0.5">
            {t.matrix.desc}
          </p>
        </div>

        <Toggle
          value={viewMode}
          onChange={(v) => setViewMode(v as RowViewMode)}
          options={[
            { value: 'code', label: t.matrix.viewCode },
            { value: 'weight_kg', label: t.matrix.viewWtKg },
            { value: 'weight_lbs', label: t.matrix.viewWtLbs },
            { value: 'height_cm', label: t.matrix.viewHtCm },
            { value: 'height_ft', label: t.matrix.viewHtFt },
          ]}
        />
      </div>

      {/* Matrix Surface */}
      <div className="rounded-2xl card-glass overflow-hidden">
        <div className="overflow-x-auto" tabIndex={0}>
          <table className="w-full text-xs text-left border-collapse min-w-[760px]">
            <thead className="caption-mono text-mute bg-canvas border-b border-hairline sticky top-0 z-10">
              <tr>
                <th scope="col" className="px-4 py-3 sticky left-0 bg-canvas border-r border-hairline z-20 w-36">
                  {viewMode === 'code' ? t.matrix.skierCode : t.matrix.bracket}
                </th>
                {BSL_RANGES.map((range, i) => (
                  <th
                    key={range.label}
                    scope="col"
                    className={cn(
                      "px-3.5 py-3 text-center transition-colors font-mono",
                      activeColIndex === i ? "bg-parchment text-primary font-bold border-x border-primary/40" : "text-mute"
                    )}
                  >
                    {range.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {ISO_11088_MATRIX.map((row, rowIndex) => {
                const isRowActive = rowIndex === activeRowIndex;
                const labelObj = SKIER_CODE_BRACKETS[rowIndex];

                return (
                  <tr
                    key={rowIndex}
                    className={cn(
                      "transition-colors",
                      isRowActive ? "bg-primary/5" : "hover:bg-input/60"
                    )}
                  >
                    <th
                      scope="row"
                      className={cn(
                        "px-4 py-2.5 font-medium whitespace-nowrap sticky left-0 bg-parchment border-r border-hairline z-10 font-mono text-xs transition-colors",
                        isRowActive ? "text-primary font-bold border-l-2 border-l-primary" : "text-ink border-l-2 border-l-transparent"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        {viewMode !== 'code' && (
                          <span className="inline-flex w-4 h-4 items-center justify-center rounded bg-canvas text-[10px] text-mute font-mono">
                            {labelObj.code}
                          </span>
                        )}
                        <span>{renderRowHeader(labelObj)}</span>
                      </div>
                    </th>
                    {row.map((cellValue, colIndex) => {
                      const isColActive = colIndex === activeColIndex;
                      const isCellActive = isRowActive && isColActive;

                      return (
                        <td
                          key={colIndex}
                          className={cn(
                            "px-3 py-2.5 text-center font-mono transition-all text-xs",
                            isCellActive && "bg-primary text-canvas font-bold shadow-[0_0_15px_var(--theme-accent)] rounded scale-105 z-10 relative",
                            !isCellActive && isRowActive && "text-primary font-bold",
                            !isCellActive && isColActive && "bg-parchment text-primary font-bold border-x border-hairline",
                            !isCellActive && !isRowActive && !isColActive && "text-mute"
                          )}
                          title={cellValue === null ? t.matrix.blankCellTitle : ""}
                        >
                          {cellValue === null ? (
                            <span className="text-mute opacity-50">—</span>
                          ) : (
                            formatDinCell(cellValue)
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-[11px] text-mute text-right font-mono">
        {t.matrix.footnote}
      </p>
    </div>
  );
}
