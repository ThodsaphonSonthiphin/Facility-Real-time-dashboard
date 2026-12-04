import type { PointStatus } from '../api/types';
import { pointStatusLabel } from '../utils/labels';
import { statusIcon } from './styles';

const dotColor: Record<PointStatus, string> = {
  Rework: 'bg-rework',
  Overdue: 'bg-signal',
  PendingInspection: 'bg-pending',
  Passed: 'bg-passed',
  NotYetDone: 'bg-idle',
  BeforeFirstRound: 'bg-idle',
  OffHours: 'bg-idle',
};

const dotTextTone: Record<PointStatus, string> = {
  Rework: 'text-rework-strong',
  Overdue: 'text-overdue',
  PendingInspection: 'text-text',
  Passed: 'text-text',
  NotYetDone: 'text-text-2',
  BeforeFirstRound: 'text-text-2',
  OffHours: 'text-text-2',
};

const solidTone: Record<PointStatus, string> = {
  Rework: 'border-rework bg-rework text-on-accent',
  Overdue: 'border-overdue bg-overdue text-on-accent',
  PendingInspection: 'border-pending bg-pending text-on-accent',
  Passed: 'border-passed bg-passed text-on-accent',
  NotYetDone: 'border-idle bg-idle text-on-accent',
  BeforeFirstRound: 'border-idle bg-idle text-on-accent',
  OffHours: 'border-idle bg-idle text-on-accent',
};

const dotSizes = {
  md: 'min-h-7 text-sm',
  lg: 'min-h-8 text-base',
} as const;

const solidSizes = {
  md: 'min-h-7 px-2.5 text-sm',
  lg: 'min-h-8 px-3 text-base',
} as const;

interface StatusChipProps {
  status: PointStatus;
  size?: 'md' | 'lg';
  /** 124 px wide so a table's column of chips lines up (DESIGN_SPEC §5 Table). */
  fixed?: boolean;
  /** Quiet dot-plus-label by default; solid fill for urgent hero/result banners (facility-0245). */
  appearance?: 'dot' | 'solid';
}

/**
 * A point's status (facility-0047 rule 4) rendered consistently on every page, always with its Thai words; the
 * visual marker (dot or icon) is decorative (`aria-hidden`), so the chip's accessible text is its words alone.
 */
export function StatusChip({ status, size = 'md', fixed = false, appearance = 'dot' }: StatusChipProps) {
  if (appearance === 'solid') {
    const Icon = statusIcon[status];
    // w-31 is the design file's 124 px table chip; no token describes it
    const width = fixed ? 'w-31 justify-center' : '';
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-none border font-display font-semibold whitespace-nowrap ${solidTone[status]} ${solidSizes[size]} ${width}`}
      >
        <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={2} />
        {pointStatusLabel[status]}
      </span>
    );
  }

  // w-31 is the design file's 124 px table chip; no token describes it
  const width = fixed ? 'w-31' : '';
  return (
    <span
      className={`inline-flex items-center gap-2 font-display font-medium whitespace-nowrap ${dotTextTone[status]} ${dotSizes[size]} ${width}`}
    >
      <span aria-hidden="true" className={`size-2 shrink-0 rounded-full ${dotColor[status]}`} />
      {pointStatusLabel[status]}
    </span>
  );
}
