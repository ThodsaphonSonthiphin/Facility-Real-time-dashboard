import { act, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { point } from '../../test/cleanerFixtures';
import { fakeServer, type FakeRoutes } from '../../test/fakeServer';
import { hub } from '../../test/fakeSignalR';
import { renderApp } from '../../test/renderApp';
import { lastScanAt, myBuilding, section, supervisorSession } from '../../test/supervisorFixtures';

function serve(answer: unknown = myBuilding(), routes: FakeRoutes = {}) {
  return fakeServer({ ...supervisorSession, 'GET /api/my-building': () => ({ status: 200, body: answer }), ...routes });
}

/** Wireframe M15's points in the server's card order (not by what waits for the Supervisor). */
const fourPoints = [
  point({ id: 1, name: 'โถงทางเดิน', status: 'NotYetDone' }),
  point({
    id: 2,
    name: 'ห้องน้ำหญิง',
    areaId: 2,
    areaCode: 'AR02',
    areaName: 'Area ถัดไป',
    status: 'PendingInspection',
    currentRound: { id: 21, start: '09:00:00', end: '11:00:00' },
    lastScan: lastScanAt('2026-10-15T03:12:00Z'), // 10:12
  }),
  point({
    id: 3,
    name: 'จุดทิ้งขยะ',
    status: 'Rework',
    currentRound: { id: 31, start: '08:00:00', end: '10:00:00' },
    lastScan: lastScanAt('2026-10-15T02:20:00Z'),
    rework: { defect: 'รอบถังขยะยังมีคราบ', requestedAt: '2026-10-15T02:40:00Z' }, // asked 09:40
  }),
  point({ id: 4, name: 'ห้องน้ำชาย', status: 'PendingInspection', lastScan: lastScanAt('2026-10-15T03:05:00Z') }), // 10:05
];

/** The hub's first start asks again (facility-0064): wait for that catch-up answer, or it could overwrite a patched card. */
async function settled(server: ReturnType<typeof serve>) {
  await waitFor(() => expect(server.calls.filter((c) => c.path === '/api/my-building')).toHaveLength(2));
  await waitFor(() => expect(screen.getByRole('button', { name: 'อัปเดต' })).toBeEnabled());
}

const cardNames = (region: HTMLElement) => within(region).getAllByRole('heading', { level: 3 }).map((h) => h.textContent);
const tiles = () =>
  within(screen.getByRole('list', { name: 'สรุปการตรวจ' }))
    .getAllByRole('listitem')
    .map((li) => li.textContent);
/** Every link inside a point card: facility-0059 says an inspection starts only from the sign's QR. */
const cardLinks = () => screen.queryAllByRole('link').filter((link) => link.closest('article, li') !== null);

describe('MyBuildingPage (M15, facility-0057)', () => {
  it('lists what waits for the Supervisor first, with interactive summary filters and the clock shift', async () => {
    serve(myBuilding([section(fourPoints)]));
    const { user } = await renderApp('/my-building');

    const own = await screen.findByRole('region', { name: 'ตึกทดลอง' });
    expect(cardNames(own)).toEqual(['ห้องน้ำชาย', 'ห้องน้ำหญิง', 'จุดทิ้งขยะ', 'โถงทางเดิน']);
    expect(screen.getByRole('heading', { level: 1, name: 'ตึกของฉัน' })).toBeInTheDocument();
    expect(screen.getByText('กะเช้า 07:00–19:00 · 2 พื้นที่ · 4 จุด')).toBeInTheDocument();
    expect(tiles()).toEqual(['2 รอตรวจ', '1 รอแม่บ้านแก้', '0 ตรวจผ่าน']);
    expect(screen.getByText('ส่ง 10:05 · แม่บ้านทดสอบ')).toBeInTheDocument();
    expect(screen.getByText('Area ถัดไป · รอบ 09:00–11:00')).toBeInTheDocument();
    expect(screen.getByText('ให้แก้ 09:40: “รอบถังขยะยังมีคราบ” · รอแม่บ้านส่งใหม่')).toBeInTheDocument();
    expect(screen.getByText('ยังไม่ส่ง · ส่งได้ถึง 12:00')).toBeInTheDocument();
    expect(screen.getAllByText('ไปที่จุดนี้แล้วสแกน QR เพื่อตรวจ')).toHaveLength(2);
    // facility-0059: only the sign's QR opens the inspection, so no point card is a link
    expect(cardLinks()).toHaveLength(0);
    // Interactive summary card filtering (Heuristics #6 & #7)
    await user.click(screen.getByRole('button', { name: /รอแม่บ้านแก้/ }));
    expect(cardNames(screen.getByRole('region', { name: 'ตึกทดลอง' }))).toEqual(['จุดทิ้งขยะ']);
    await user.click(screen.getByRole('button', { name: 'แสดงทุกสถานะ (4 จุด)' }));
    expect(cardNames(screen.getByRole('region', { name: 'ตึกทดลอง' }))).toEqual([
      'ห้องน้ำชาย',
      'ห้องน้ำหญิง',
      'จุดทิ้งขยะ',
      'โถงทางเดิน',
    ]);
  });

  it('outside the own shift it says so and does not send anyone to scan (facility-0048)', async () => {
    serve(myBuilding([section(fourPoints, { canInspect: false })]));
    await renderApp('/my-building');

    expect(await screen.findByText('ตอนนี้ไม่ใช่กะของคุณ ดูได้ แต่สแกนตรวจไม่ได้')).toBeInTheDocument();
    expect(screen.queryByText('ไปที่จุดนี้แล้วสแกน QR เพื่อตรวจ')).not.toBeInTheDocument();
  });

  it('a building covered this shift has its own section after the own building (facility-0048)', async () => {
    serve(
      myBuilding([
        section([point()]),
        section([point({ id: 21, name: 'ห้องประชุม', areaId: 5, buildingCode: 'B' })], {
          buildingId: 2,
          buildingCode: 'B',
          buildingName: 'ตึกข้างเคียง',
          isCover: true,
        }),
      ]),
    );
    await renderApp('/my-building');

    const covered = await screen.findByRole('region', { name: 'ตึกข้างเคียง (ตรวจแทนกะนี้)' });
    expect(cardNames(covered)).toEqual(['ห้องประชุม']);
    expect(screen.getAllByRole('region').map((r) => r.getAttribute('aria-labelledby')).filter(Boolean)).toEqual(['building-1', 'building-2']);
  });

  it('an account with no building says to ask the Admin', async () => {
    serve(myBuilding([]));
    await renderApp('/my-building');

    expect(await screen.findByText('ยังไม่มีตึกให้ตรวจ แจ้งแอดมินให้ตรวจตึกที่คุณรับผิดชอบ')).toBeInTheDocument();
  });

  it('a building with no points says so', async () => {
    serve(myBuilding([section([])]));
    await renderApp('/my-building');

    expect(await screen.findByText('ตึกนี้ยังไม่มีจุด')).toBeInTheDocument();
  });

  it('a pushed submission or inspection changes its card at once and moves it ("อัปเดตเอง")', async () => {
    const server = serve(myBuilding([section(fourPoints)]));
    await renderApp('/my-building');
    const own = await screen.findByRole('region', { name: 'ตึกทดลอง' });
    await settled(server);
    expect(hub.latest().tokens).toEqual(['token-supervisor']);
    expect(hub.latest().serverTimeoutInMilliseconds).toBe(30_000); // a phone keeps the client's own wait (facility-0107)

    act(() =>
      hub.latest().push('ScanRecorded', { ...fourPoints[0], status: 'PendingInspection', lastScan: lastScanAt('2026-10-15T03:20:00Z') }),
    );

    // RTK Query tells the page about a cache patch on the next frame, so the first look waits for it
    await waitFor(() => expect(cardNames(own)).toEqual(['ห้องน้ำชาย', 'ห้องน้ำหญิง', 'โถงทางเดิน', 'จุดทิ้งขยะ']));
    expect(screen.getByText('ส่ง 10:20 · แม่บ้านทดสอบ')).toBeInTheDocument();
    expect(tiles()).toEqual(['3 รอตรวจ', '1 รอแม่บ้านแก้', '0 ตรวจผ่าน']);

    act(() => hub.latest().push('InspectionRecorded', { ...fourPoints[3], status: 'Passed' }));

    await waitFor(() => expect(cardNames(own)).toEqual(['ห้องน้ำหญิง', 'โถงทางเดิน', 'จุดทิ้งขยะ', 'ห้องน้ำชาย']));
    expect(screen.getByText('ตรวจผ่าน · ส่ง 10:05 · แม่บ้านทดสอบ')).toBeInTheDocument();
    expect(tiles()).toEqual(['2 รอตรวจ', '1 รอแม่บ้านแก้', '1 ตรวจผ่าน']);
  });

  it('a push that lands while an older answer is still on its way is not overwritten by it', async () => {
    const old = myBuilding([section(fourPoints)]);
    const pushed = { ...fourPoints[0], status: 'PendingInspection' as const, lastScan: lastScanAt('2026-10-15T03:20:00Z') };
    const afterPush = myBuilding([section([pushed, ...fourPoints.slice(1)])]); // what the server says once the push is committed
    let release: () => void = () => undefined;
    const held = new Promise<void>((resolve) => (release = resolve));
    let gets = 0;
    const server = serve(old, {
      'GET /api/my-building': async () => {
        gets += 1;
        if (gets === 2) {
          await held; // the catch-up answer, read from the database before the push below
        }
        return { status: 200, body: gets > 2 ? afterPush : old };
      },
    });
    await renderApp('/my-building');
    await screen.findByRole('region', { name: 'ตึกทดลอง' });
    await waitFor(() => expect(server.calls.filter((c) => c.path === '/api/my-building')).toHaveLength(2));

    act(() => hub.latest().push('ScanRecorded', pushed));
    release();

    await waitFor(() => expect(server.calls.filter((c) => c.path === '/api/my-building')).toHaveLength(3));
    await waitFor(() => expect(screen.getByRole('button', { name: 'อัปเดต' })).toBeEnabled());
    expect(screen.getByText('ส่ง 10:20 · แม่บ้านทดสอบ')).toBeInTheDocument();
  });

  it('stays quiet when the hub reconnects online, shows the connection banner only while offline, and refetches on retry or reconnect', async () => {
    const server = serve();
    const { user } = await renderApp('/my-building');
    await screen.findByRole('region', { name: 'ตึกทดลอง' });
    await settled(server);

    act(() => hub.latest().reconnecting());
    expect(screen.queryByText(/ข้อมูลอาจยังไม่ล่าสุด/)).not.toBeInTheDocument();
    expect(screen.queryByText('ขาดการเชื่อมต่อ')).not.toBeInTheDocument();

    act(() => hub.latest().reconnected());
    await waitFor(() => expect(server.calls.filter((c) => c.path === '/api/my-building')).toHaveLength(3));

    act(() => window.dispatchEvent(new Event('offline')));
    expect(screen.getByText('ขาดการเชื่อมต่อ')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'ลองใหม่' }));
    await waitFor(() => expect(server.calls.filter((c) => c.path === '/api/my-building')).toHaveLength(4));

    act(() => window.dispatchEvent(new Event('online')));
    expect(screen.queryByText('ขาดการเชื่อมต่อ')).not.toBeInTheDocument();
  });

  it('"อัปเดต" asks the server again', async () => {
    const server = serve();
    const { user } = await renderApp('/my-building');
    await screen.findByRole('region', { name: 'ตึกทดลอง' });
    await settled(server);

    await user.click(screen.getByRole('button', { name: 'อัปเดต' }));

    await waitFor(() => expect(server.calls.filter((c) => c.path === '/api/my-building')).toHaveLength(3));
  });

  it('logging out from the Account tab closes the live connection after confirmation', async () => {
    serve(undefined, { 'POST /api/auth/logout': () => ({ status: 204 }) });
    const { user } = await renderApp('/my-building');
    await screen.findByRole('region', { name: 'ตึกทดลอง' });

    const nav = screen.getByRole('navigation', { name: 'เมนูหัวหน้างาน' });
    await user.click(within(nav).getByRole('link', { name: 'บัญชี' }));
    await user.click(await screen.findByRole('button', { name: 'ออกจากระบบ' }));
    await user.click(await screen.findByRole('button', { name: 'ยืนยันออกจากระบบ' }));

    await waitFor(() => expect(hub.latest().stops).toBe(1));
  });

  it('a failed load shows the error and keeps the heading', async () => {
    fakeServer({ ...supervisorSession, 'GET /api/my-building': () => ({ status: 503 }) });
    await renderApp('/my-building');

    expect(await screen.findByRole('alert')).toHaveTextContent('ระบบขัดข้อง ลองอีกครั้งในอีกสักครู่');
    expect(screen.getByRole('heading', { level: 1, name: 'ตึกของฉัน' })).toBeInTheDocument();
  });

  it('read error offers a retry button that reloads the building', async () => {
    let attempts = 0;
    const server = serve(myBuilding([section(fourPoints)]), {
      'GET /api/my-building': () => {
        attempts += 1;
        return attempts === 1 ? { status: 503 } : { status: 200, body: myBuilding([section(fourPoints)]) };
      },
    });
    const { user } = await renderApp('/my-building');

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('ระบบขัดข้อง ลองอีกครั้งในอีกสักครู่');
    await user.click(within(alert).getByRole('button', { name: 'ลองอีกครั้ง' }));

    expect(await screen.findByRole('region', { name: 'ตึกทดลอง' })).toBeInTheDocument();
    expect(server.calls.filter((c) => c.path === '/api/my-building').length).toBeGreaterThanOrEqual(2);
  });

  it('never renders CleanerBottomNav for a Supervisor', async () => {
    serve(myBuilding([section(fourPoints)]));
    await renderApp('/my-building');

    await screen.findByRole('region', { name: 'ตึกทดลอง' });
    expect(screen.queryByRole('navigation', { name: 'เมนูหลักแม่บ้าน' })).not.toBeInTheDocument();
  });

  it('starts all three inspection filter tiles unpressed and toggles aria-pressed on click (Showroom Minimal)', async () => {
    serve(myBuilding([section(fourPoints)]));
    const { user } = await renderApp('/my-building');

    await screen.findByRole('region', { name: 'ตึกทดลอง' });
    expect(screen.getByText('02 / SUPERVISOR DESK')).toBeInTheDocument();

    const pendingTile = screen.getByRole('button', { name: /รอตรวจ/ });
    const reworkTile = screen.getByRole('button', { name: /รอแม่บ้านแก้/ });
    const passedTile = screen.getByRole('button', { name: /ตรวจผ่าน/ });

    expect(pendingTile).toHaveAttribute('aria-pressed', 'false');
    expect(reworkTile).toHaveAttribute('aria-pressed', 'false');
    expect(passedTile).toHaveAttribute('aria-pressed', 'false');

    await user.click(pendingTile);
    expect(pendingTile).toHaveAttribute('aria-pressed', 'true');
    expect(reworkTile).toHaveAttribute('aria-pressed', 'false');
    expect(passedTile).toHaveAttribute('aria-pressed', 'false');

    await user.click(reworkTile);
    expect(pendingTile).toHaveAttribute('aria-pressed', 'false');
    expect(reworkTile).toHaveAttribute('aria-pressed', 'true');
    expect(passedTile).toHaveAttribute('aria-pressed', 'false');

    await user.click(passedTile);
    expect(pendingTile).toHaveAttribute('aria-pressed', 'false');
    expect(reworkTile).toHaveAttribute('aria-pressed', 'false');
    expect(passedTile).toHaveAttribute('aria-pressed', 'true');

    await user.click(passedTile);
    expect(passedTile).toHaveAttribute('aria-pressed', 'false');
  });
});
