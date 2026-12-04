import { Check, List, RotateCcw } from 'lucide-react';
import { Link } from 'react-router';
import { Note } from '../../shared/components/Note';
import { ResultScreen } from '../../shared/components/ResultScreen';
import { StatusChip } from '../../shared/components/StatusChip';
import { buttonClass, noteClass } from '../../shared/components/styles';
import { formatRound, formatTime } from '../../shared/utils/thaiTime';
import type { InspectionRecorded, InspectionVisit } from './inspectApi';
import type { InspectDraft } from './inspectRules';

interface InspectResultProps {
  visit: InspectionVisit;
  draft: InspectDraft;
  result: InspectionRecorded;
}

/**
 * Wireframe M7 (facility-0029): the verdict is saved; ไม่สะอาด puts the defect on the Cleaner's card at once. A full
 * screen like the Cleaner's result (the design file's Result): green for สะอาด, orange for ไม่สะอาด, since the work is
 * saved but waits for a fix.
 */
export function InspectResult({ visit, draft, result }: InspectResultProps) {
  const { point } = visit;
  const cleaner = visit.submission?.cleanerName ?? 'แม่บ้าน';
  const passed = result.result === 'Passed';
  return (
    <ResultScreen
      tone={passed ? 'ok' : 'warn'}
      icon={
        passed ? (
          <Check aria-hidden="true" className="size-14" strokeWidth={2.25} />
        ) : (
          <RotateCcw aria-hidden="true" className="size-14" strokeWidth={2.25} />
        )
      }
      title={`บันทึกผลตรวจแล้ว ${formatTime(result.inspectedAt)}`}
      bottom={
        <Link className={buttonClass('primary', 'main')} data-tap="" to="/my-building">
          <List aria-hidden="true" className="size-6" />
          กลับไปตึกของฉัน
        </Link>
      }
    >
      <span className="text-lg text-text-3">{`ตรวจงาน · ${point.areaName} · ตึก ${point.buildingCode}`}</span>
      <span className="text-xl font-semibold">
        {[point.name, point.currentRound ? `รอบ ${formatRound(point.currentRound)}` : null].filter(Boolean).join(' · ')}
      </span>
      <div className="flex w-full flex-col gap-3 text-left">
        {/* The verdict and the point's new status, large enough to read at arm's length (pages/phone.md) */}
        {passed ? (
          <section className={noteClass('success')}>
            <p className={verdictClass}>
              <strong>ผล: สะอาด</strong>
              <StatusChip status={result.newPointStatus} size="lg" appearance="solid" />
            </p>
          </section>
        ) : (
          <section className={`flex flex-col gap-1 ${noteClass('error')}`}>
            <p className={verdictClass}>
              <strong>ผล: ไม่สะอาด</strong>
              <StatusChip status={result.newPointStatus} size="lg" appearance="solid" />
            </p>
            <span>{`“${draft.defect.trim()}”`}</span>
            <span>{`${cleaner} จะเห็นสิ่งที่ต้องแก้ในหน้า “งานของฉัน” และตอนสแกนป้ายจุดนี้ เมื่อส่งงานใหม่แล้ว ให้ตรวจอีกครั้ง`}</span>
            {point.nextRound && (
              <span>{`ถ้ายังไม่ส่งงานแก้ก่อนเริ่มรอบ ${formatRound(point.nextRound)} ระบบจะบันทึกรอบนี้ว่า “ไม่ได้แก้”`}</span>
            )}
          </section>
        )}
        {result.withinRadius === false && (
          <Note tone="warn">{`ไกลป้าย: ห่างป้าย ${result.distanceM} ม. แอดมินจะเห็นรายการนี้`}</Note>
        )}
        {result.withinRadius === true && (
          <p className="text-center text-sm text-text-2 tabular-nums">{`ห่างป้าย ${result.distanceM} ม. · อยู่ในรัศมี`}</p>
        )}
      </div>
    </ResultScreen>
  );
}

const verdictClass = 'flex flex-wrap items-center gap-2 text-lg';
