import { RotateCcw } from 'lucide-react';
import { Link } from 'react-router';
import { AdminPageHeader } from '../../../shared/components/AdminPageHeader/AdminPageHeader';
import { Button } from '../../../shared/components/Button';
import { Field, Select, TextInput } from '../../../shared/components/Field';
import { LiveBadge } from '../../../shared/components/LiveBadge/LiveBadge';
import { Note } from '../../../shared/components/Note';
import { PageLoading } from '../../../shared/components/PageState';
import { Segmented } from '../../../shared/components/Segmented';
import { linkClass } from '../../../shared/components/styles';
import { AreaResults } from '../AreaResults/AreaResults';
import { BuildingComparison } from '../BuildingComparison/BuildingComparison';
import { CoveragePanel } from '../CoveragePanel/CoveragePanel';
import { FollowUpGroups } from '../FollowUpGroups/FollowUpGroups';
import { RoundHistory } from '../RoundHistory/RoundHistory';
import { useOverviewPage } from './useOverviewPage';

/** Admin combined overview page: one consistent summary/list projection with scoped drill-through. */
export function OverviewPage() {
  const model = useOverviewPage();

  return (
    <main className="motion-view flex min-w-0 flex-col gap-5 text-sm text-text sm:gap-6">
      <AdminPageHeader
        kicker="01 / EXECUTIVE OVERVIEW"
        title="ภาพรวมการดูแลพื้นที่"
        titleSize="prominent"
        subtitle={model.periodText}
        actions={<LiveBadge />}
      />

      <p role="status" aria-label="สถานะภาพรวม" aria-live="polite" className="sr-only">
        {model.statusAnnouncement}
      </p>

      {model.invalidContext ? (
        <Note tone="error" title="ลิงก์หน้านี้ไม่ถูกต้อง">
          <p>{model.error}</p>
          <p className="mt-2">
            <Link className={linkClass} to="/admin/overview">
              กลับหน้าภาพรวม
            </Link>
          </p>
        </Note>
      ) : (
        <>
          <section
            role="region"
            aria-label="ตัวกรองภาพรวม"
            className="grid grid-cols-1 items-start gap-3 rounded-none border border-border bg-surface p-4 sm:grid-cols-2 lg:flex lg:flex-wrap lg:justify-between"
          >
            <div className="contents lg:flex lg:flex-wrap lg:items-start lg:gap-3">
              <div className="flex min-w-0 flex-col gap-1">
                <span className="font-semibold">กะ</span>
                <Segmented
                  size="adaptive"
                  label="กะ"
                  options={model.shiftOptions}
                  value={model.shiftValue}
                  disabled={model.controlsDisabled}
                  onChange={model.onShift}
                />
              </div>

              <Field label="วันที่ของกะ" help={model.dateHelpText}>
                <TextInput
                  size="adaptive"
                  type="date"
                  className="w-full lg:w-auto"
                  value={model.dateInputValue}
                  max={model.dateMaxValue}
                  disabled={model.controlsDisabled}
                  onChange={(event) => model.onDate(event.target.value)}
                />
              </Field>

              <div className={model.canResetToCurrent ? 'min-w-0' : 'min-w-0 sm:col-span-2 lg:col-span-1'}>
                <Field label="ตึก">
                  <Select
                    size="adaptive"
                    className="w-full max-w-full lg:w-auto lg:max-w-72"
                    value={model.buildingValue}
                    disabled={model.controlsDisabled}
                    onChange={(event) =>
                      model.onBuilding(event.target.value === '' ? undefined : Number(event.target.value))
                    }
                  >
                    <option value="">ทุกตึก</option>
                    {model.buildingOptions.map((building) => (
                      <option key={building.id} value={building.id}>
                        {building.label}
                      </option>
                    ))}
                  </Select>
                </Field>
              </div>
            </div>

            {model.canResetToCurrent && (
              <Button size="adaptive" variant="secondary" className="w-full sm:mt-6 sm:w-auto" onClick={model.onResetToCurrent}>
                <RotateCcw aria-hidden="true" className="size-4" />
                กลับกะปัจจุบัน
              </Button>
            )}
          </section>

          {model.loading && <PageLoading lines={3}>กำลังโหลดภาพรวม...</PageLoading>}

          {!model.response && model.error && (
            <Note tone="error" onRetry={model.retry}>
              {model.error}
            </Note>
          )}

          {model.response && model.error && (
            <Note tone="warn" onRetry={model.retry}>
              {`อัปเดตข้อมูลไม่ได้ (${model.error}) · แสดงข้อมูลเมื่อ ${model.readAtText} น.`}
            </Note>
          )}

          {model.response && model.recovering && !model.error && (
            <Note tone="warn" status>
              {`กำลังตรวจสอบข้อมูลล่าสุด · ข้อมูลเมื่อ ${model.readAtText} น.`}
            </Note>
          )}

          {model.refreshing && !model.recovering && !model.error && (
            <Note tone="info">กำลังอัปเดตข้อมูล...</Note>
          )}

          {!model.refreshing && !model.recovering && !model.error && model.updatedNotice && (
            <Note tone="info">{model.updatedNotice}</Note>
          )}

          {model.notStartedMessage && (
            <Note tone="info" alert={false} title="กะนี้ยังไม่เริ่ม">
              {model.notStartedMessage}
            </Note>
          )}

          {model.response && (
            <>
              <section aria-labelledby="overview-shift-summary" className="rounded-none border border-border bg-surface">
                <h2 id="overview-shift-summary" className="border-b border-border px-5 py-3 font-display text-sm font-semibold">
                  สรุปผลของกะ
                </h2>
                <div className="grid min-w-0 grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
                  {model.panels.map((panel) => (
                    <CoveragePanel key={panel.title} {...panel} onGroup={model.onGroup} />
                  ))}
                </div>
              </section>

              <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] xl:gap-6">
                <FollowUpGroups {...model.followUp} onGroup={model.onGroup} />
                <BuildingComparison {...model.buildings} onSelect={model.onBuildingGroup} />
              </div>
              <RoundHistory {...model.history} onGroup={model.onGroup} />
              <AreaResults {...model.results} onPage={model.onPage} />
            </>
          )}
        </>
      )}
    </main>
  );
}
