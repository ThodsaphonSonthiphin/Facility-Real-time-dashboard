import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CoveragePanel } from './CoveragePanel';

describe('CoveragePanel (Showroom Minimal)', () => {
  it('renders an accessible horizontal progress bar instead of a conic donut ring', () => {
    const onGroup = vi.fn();
    render(
      <CoveragePanel
        title="เข้าพื้นที่ครบ"
        metric={{ text: '94%', explanation: '', percent: 94, denominatorText: '68 / 72 พื้นที่', tone: 'passed' }}
        groups={[
          { key: 'notEntered', label: 'ยังไม่มีคน', text: '4', tone: 'overdue', selected: false },
          { key: 'entered', label: 'ลงเวลาแล้ว', text: '68', tone: 'passed', selected: true },
        ]}
        onGroup={onGroup}
      />,
    );

    const progressbar = screen.getByRole('progressbar', { name: 'เข้าพื้นที่ครบ' });
    expect(progressbar).toHaveAttribute('aria-valuemin', '0');
    expect(progressbar).toHaveAttribute('aria-valuemax', '100');
    expect(progressbar).toHaveAttribute('aria-valuenow', '94');
    expect(screen.getByText('68 / 72 พื้นที่')).toBeInTheDocument();

    const trigger = screen.getByRole('button', { name: 'ยังไม่มีคน 4 พื้นที่' });
    expect(trigger).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByRole('button', { name: 'ลงเวลาแล้ว 68 พื้นที่' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(trigger);
    expect(onGroup).toHaveBeenCalledWith('notEntered');
  });

  it('omits the progress bar when percent is null and clamps out-of-range percents', () => {
    const { rerender } = render(
      <CoveragePanel
        title="พื้นที่ที่ตรวจครบ"
        metric={{ text: '—', explanation: 'กะนี้ยังไม่เริ่ม', percent: null, tone: 'pending' }}
        groups={[]}
        onGroup={vi.fn()}
      />,
    );

    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
    expect(screen.getByText('กะนี้ยังไม่เริ่ม')).toBeInTheDocument();

    rerender(
      <CoveragePanel
        title="พื้นที่ที่ตรวจครบ"
        metric={{ text: '100%', explanation: '', percent: 104.6, tone: 'pending' }}
        groups={[]}
        onGroup={vi.fn()}
      />,
    );

    expect(screen.getByRole('progressbar', { name: 'พื้นที่ที่ตรวจครบ' })).toHaveAttribute('aria-valuenow', '100');
  });
});
