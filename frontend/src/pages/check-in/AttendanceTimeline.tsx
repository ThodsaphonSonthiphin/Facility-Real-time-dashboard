import { Check } from 'lucide-react';
import type { AttendanceAction, AttendanceEvent, AttendanceState } from '../../shared/api/types';
import { actionStateLabel, attendanceEventLabel, attendanceEvents } from '../../shared/utils/labels';
import { formatTime } from '../../shared/utils/thaiTime';

/** One drawn action: what it is, and the actual time only when the server says there is one. */
interface TimelineRow extends AttendanceAction {
  withinRadius?: boolean;
}

/**
 * Spec §8: the slot's own ordered lifecycle, read from the server's `actions` so a legacy slot keeps its four rows and a
 * numbered slot shows six. A kind with no scan (`skipped`, `missing`, `not-applicable`) never invents a time; the plan's
 * own `expectedAt` is shown apart from it. A page answered without `actions` (an older answer) falls back to the slot's
 * events and the allowed list, which is exactly what the four-row timeline always showed.
 */
function timelineRows(attendance: AttendanceState): TimelineRow[] {
  if (attendance.actions?.length) {
    return attendance.actions.map((action) => ({
      ...action,
      withinRadius: attendance.events.find((event) => event.eventType === action.eventType)?.withinRadius ?? undefined,
    }));
  }
  return attendanceEvents.map((eventType) => {
    const event = attendance.events.find((entry) => entry.eventType === eventType);
    return {
      eventType,
      state: event ? 'recorded' : 'pending',
      occurredAt: event?.occurredAt,
      source: event?.source,
      withinRadius: event?.withinRadius ?? undefined,
    };
  });
}

/**
 * Showroom Minimal CheckIn list: a compact horizontal step strip above the ordered lifecycle list. Recorded rows show
 * a green tick and monospace timestamp, the next action is highlighted on a Signal Orange tint, and remaining actions
 * stay neutral. Every action without an actual fact shows its status, including explicit skips and missing scans, and
 * says "ไม่ต้องลงเวลาเนื่องจากลา" once a recorded departure and leave make it unnecessary (spec §7).
 */
export function AttendanceTimeline({ attendance, next }: { attendance: AttendanceState; next?: AttendanceEvent }) {
  const rows = timelineRows(attendance);
  const recordedCount = rows.filter((row) => row.state === 'recorded').length;

  return (
    <div className="flex flex-col gap-3">
      <div
        role="progressbar"
        aria-label="ความคืบหน้าการลงเวลา"
        aria-valuemin={0}
        aria-valuemax={rows.length}
        aria-valuenow={recordedCount}
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${rows.length}, minmax(0, 1fr))` }}
      >
        {rows.map((row) => {
          const recorded = row.state === 'recorded';
          const isNext = !recorded && row.eventType === next && row.state !== 'not-applicable';
          const barClass = recorded ? 'bg-accent' : isNext ? 'bg-signal' : 'bg-skeleton';
          return <span key={row.eventType} aria-hidden="true" className={`h-1.5 ${barClass}`} />;
        })}
      </div>
      <ol
        className="m-0 flex list-none flex-col divide-y divide-border overflow-hidden rounded-none border border-border bg-surface p-0"
        aria-label="วันนี้"
      >
        {rows.map((row, index) => {
          const actualAt = row.state === 'recorded' ? row.occurredAt : undefined;
          const recorded = actualAt != null;
          const onLeave = row.state === 'not-applicable';
          const isNext = !recorded && row.eventType === next && !onLeave;
          const dot = recorded
            ? 'bg-passed text-on-accent'
            : isNext
              ? 'bg-signal-text text-on-accent'
              : 'border border-border bg-idle-bg text-idle';
          return (
            <li
              key={row.eventType}
              className={`flex min-h-12 items-center gap-2.5 px-3.5 py-2.5 ${isNext ? 'bg-signal-bg' : ''}`}
            >
              <span
                aria-hidden="true"
                // The number is drawn from data-n, so it is not part of the row's text
                data-n={index + 1}
                className={`flex size-6 shrink-0 items-center justify-center rounded-none font-mono text-xs font-extrabold ${recorded ? '' : 'before:content-[attr(data-n)]'} ${dot}`}
              >
                {recorded && <Check aria-hidden="true" className="size-4" />}
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className={`text-base font-bold ${isNext ? 'text-signal-text' : 'text-text'}`}>
                  {attendanceEventLabel(row.eventType, attendance.shift ?? undefined)}
                </span>
                {recorded && row.source === 'SupervisorAdd' && <span className="text-xs text-text-2">หัวหน้าเติมเวลา</span>}
                {recorded && (row.source === 'AdminAdd' || row.source === 'AdminEdit') && (
                  <span className="text-xs text-text-2">แอดมินแก้เวลา</span>
                )}
                {onLeave && <span className="text-text-2">{actionStateLabel[row.state]}</span>}
                {!recorded && !onLeave && row.expectedAt && (
                  <span className="text-xs text-text-2">
                    {'แผน '}
                    <span className="font-mono tabular-nums">{formatTime(row.expectedAt)}</span>
                  </span>
                )}
              </span>{' '}
              {!onLeave && (
                <span
                  className={`max-w-24 text-right text-base tabular-nums ${
                    recorded ? 'font-mono font-bold text-passed' : isNext ? 'font-semibold text-signal-text' : 'text-text-2'
                  }`}
                >
                  {recorded ? formatTime(actualAt) : actionStateLabel[row.state]}
                </span>
              )}
              {row.withinRadius === false && (
                <>
                  {' '}
                  <span className="text-xs font-bold text-overdue">ไกลป้าย</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
