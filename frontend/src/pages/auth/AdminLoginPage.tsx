import { Eye, EyeOff, LogIn } from 'lucide-react';
import { Link, Navigate } from 'react-router';
import { buildCommit } from '../../shared/version/buildInfo';
import { Button } from '../../shared/components/Button';
import { Field, TextInput } from '../../shared/components/Field';
import { Note } from '../../shared/components/Note';
import { Spinner } from '../../shared/components/PageState';
import { ProjectLogo } from '../../shared/components/ProjectLogo';
import { linkClass } from '../../shared/components/styles';
import { useAdminLoginPage } from './useAdminLoginPage';

const EDITORIAL_SPECS = [
  {
    number: '01',
    title: 'ครอบคลุมทุกพื้นที่และกะทำงาน',
    description: 'ติดตามทั้งกะเช้าและกะดึกพร้อมแจ้งเตือนจุดที่ยังไม่มีคน',
  },
  {
    number: '02',
    title: 'สแกนป้าย QR หน้างานได้ด้วยมือเดียว',
    description: 'ออกแบบเพื่อมือถือแม่บ้านกลางแจ้ง พร้อมตรวจพิกัดอัตโนมัติ',
  },
  {
    number: '03',
    title: 'เชื่อมตารางงาน การลา และส่งออกรายงาน',
    description: 'หัวหน้างานจัดคนแทนได้ทันทีและแอดมินสรุปผลเป็น Excel ได้ในคลิกเดียว',
  },
] as const;

/** D0: Showroom Minimal Split-Screen Editorial login on desktop (>= 1024 px), single-column light form on narrower screens. */
export function AdminLoginPage() {
  const page = useAdminLoginPage();

  if (page.redirectTo) {
    return <Navigate to={page.redirectTo} replace />;
  }

  return (
    <div className="min-h-svh bg-bg text-sm text-text lg:grid lg:grid-cols-2">
      <aside
        aria-label="ภาพรวมระบบ"
        className="hidden flex-col justify-between bg-ink-surface px-12 py-12 text-on-accent lg:flex"
      >
        <div className="flex flex-col gap-10">
          <ProjectLogo dark />
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs font-medium tracking-wider text-signal uppercase">
              00 / REAL-TIME FACILITY OPERATIONS
            </p>
            <h2 className="font-display text-3xl font-semibold text-on-accent">
              มาตรฐานใหม่แห่งการบริหารงานความสะอาดอาคาร
            </h2>
            <p className="max-w-112 text-sm text-ink-muted">
              ติดตามการเข้าพื้นที่ สแกนส่งงาน และตรวจคุณภาพครบทุกจุดแบบเรียลไทม์ ลดความล่าช้าและโปร่งใสทุกกะทำงาน
            </p>
          </div>
          <ol className="flex flex-col">
            {EDITORIAL_SPECS.map((spec) => (
              <li key={spec.number} className="flex items-baseline gap-4 border-t border-ink-border py-4">
                <span className="font-mono text-xs font-bold text-signal tabular-nums">{spec.number}</span>
                <div className="flex flex-col gap-0.5">
                  <span className="font-display text-sm font-semibold text-on-accent">{spec.title}</span>
                  <span className="text-xs text-ink-muted">{spec.description}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ink-border pt-6 font-mono text-xs text-ink-muted">
          <span>กะเช้า 07:00–19:00 · กะดึก 19:00–07:00</span>
          <span>{buildCommit}</span>
        </div>
      </aside>

      <main className="flex min-h-svh items-center justify-center px-4 py-12">
        <div className="flex w-full max-w-100 flex-col gap-6">
          <header className="flex flex-col gap-3">
            <div className="lg:hidden">
              <ProjectLogo />
            </div>
            <h1 className="font-display text-2xl font-semibold">แอดมินเข้าสู่ระบบ</h1>
          </header>
          <form
            className="flex flex-col gap-4 rounded-none border border-border bg-surface p-6"
            onSubmit={page.onSubmit}
            aria-busy={page.isLoading}
          >
            {page.returnsToPage && <Note tone="info">เข้าสู่ระบบเพื่อกลับไปยังหน้าที่เปิดไว้</Note>}
            {page.errorText && <div id={page.errorId}><Note tone="error">{page.errorText}</Note></div>}
            <Field label="ชื่อผู้ใช้">
              <TextInput
                size="desk"
                type="text"
                autoComplete="username"
                required
                disabled={page.isLoading}
                value={page.username}
                onChange={(event) => page.setUsername(event.target.value)}
              />
            </Field>
            <div className="flex flex-col gap-1">
              <label htmlFor={page.passwordId} className="font-semibold">รหัสผ่าน</label>
              <div className="flex gap-2">
                <TextInput
                  id={page.passwordId}
                  size="desk"
                  className="min-w-0 flex-1"
                  type={page.passwordVisible ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  disabled={page.isLoading}
                  aria-invalid={page.credentialInvalid || undefined}
                  aria-describedby={page.credentialInvalid ? page.errorId : undefined}
                  value={page.password}
                  onChange={(event) => page.setPassword(event.target.value)}
                />
                <Button size="desk" className="shrink-0" onClick={page.togglePassword} disabled={page.isLoading}>
                  {page.passwordVisible
                    ? <EyeOff aria-hidden="true" className="size-4" />
                    : <Eye aria-hidden="true" className="size-4" />}
                  {page.passwordVisible ? 'ซ่อน' : 'แสดง'}
                </Button>
              </div>
            </div>
            <Button type="submit" variant="primary" size="desk" className="w-full" disabled={page.isLoading}>
              {page.isLoading
                ? <Spinner />
                : <LogIn aria-hidden="true" className="size-4" />}
              {page.isLoading ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
            </Button>
          </form>
          <footer className="flex flex-col gap-2 text-center text-xs text-text-2">
            <span>ลืมรหัสผ่าน ติดต่อแอดมินคนอื่นเพื่อตั้งใหม่</span>
            <Link className={`${linkClass} self-center`} to="/login" state={page.linkState}>
              หน้าเข้าสู่ระบบของพนักงาน
            </Link>
            <span>เวอร์ชัน {buildCommit}</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
