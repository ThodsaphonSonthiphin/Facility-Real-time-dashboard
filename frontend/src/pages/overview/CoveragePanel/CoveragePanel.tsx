import { focusRing } from '../../../shared/components/styles';
import type { CoveragePanelProps, SwatchTone } from './type';

const swatchToneClass: Record<SwatchTone, string> = {
  passed: 'bg-passed',
  pending: 'bg-pending',
  overdue: 'bg-signal',
  rework: 'bg-rework',
  idle: 'bg-idle',
};

const barFillClass = {
  passed: 'bg-passed',
  pending: 'bg-accent',
} as const;

/** Swiss Hairline KPI cell with left-aligned mono metric, 6px horizontal meter, and drill-through group triggers. */
export function CoveragePanel({ title, metric, groups, onGroup }: CoveragePanelProps) {
  const clampedPercent = metric.percent !== null ? Math.max(0, Math.min(100, Math.round(metric.percent))) : null;

  return (
    <section className="flex min-w-0 flex-col gap-3 p-5">
      <h3 className="font-display text-sm font-medium text-text-2">{title}</h3>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="font-mono text-3xl/tight font-bold text-text tabular-nums">{metric.text}</p>
        {metric.denominatorText && (
          <p className="font-mono text-xs font-medium text-text-2 tabular-nums">{metric.denominatorText}</p>
        )}
      </div>
      {clampedPercent !== null && (
        <div
          role="progressbar"
          aria-label={title}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={clampedPercent}
          className="h-1.5 w-full overflow-hidden rounded-none bg-skeleton"
        >
          <div className={`h-full ${barFillClass[metric.tone]}`} style={{ width: `${clampedPercent}%` }} />
        </div>
      )}
      {metric.explanation && <p className="text-xs text-text-2">{metric.explanation}</p>}
      <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
        {groups.map((group) => (
          <button
            key={group.key}
            type="button"
            data-tap=""
            aria-pressed={group.selected}
            onClick={() => onGroup(group.key)}
            className={`inline-flex min-h-11 max-w-full cursor-pointer items-center gap-1.5 rounded-none border border-border bg-surface px-2.5 text-left font-display text-xs font-medium text-text transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent lg:min-h-9 ${focusRing}`}
          >
            {group.tone && (
              <span
                aria-hidden="true"
                className={`size-2 shrink-0 rounded-full ${swatchToneClass[group.tone]}`}
              />
            )}
            <span>
              {group.label} {group.text} พื้นที่
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
