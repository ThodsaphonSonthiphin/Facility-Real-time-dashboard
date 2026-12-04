import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AttendanceTimeline } from './AttendanceTimeline';

describe('AttendanceTimeline (Showroom Minimal)', () => {
  it('renders a visual step progress bar alongside the ordered attendance list', () => {
    render(
      <AttendanceTimeline
        attendance={{
          shift: 'Day',
          events: [
            {
              eventType: 'ShiftIn',
              occurredAt: '2026-12-04T07:02:00+07:00',
              source: 'Scan',
              withinRadius: true,
            },
          ],
          actions: [
            { eventType: 'ShiftIn', state: 'recorded', occurredAt: '2026-12-04T07:02:00+07:00' },
            { eventType: 'Break1Out', state: 'pending', expectedAt: '2026-12-04T11:00:00+07:00' },
            { eventType: 'Break1In', state: 'pending' },
            { eventType: 'ShiftOut', state: 'pending' },
          ],
        }}
        next="Break1Out"
      />,
    );

    const progress = screen.getByRole('progressbar', { name: 'ความคืบหน้าการลงเวลา' });
    expect(progress).toHaveAttribute('aria-valuemin', '0');
    expect(progress).toHaveAttribute('aria-valuemax', '4');
    expect(progress).toHaveAttribute('aria-valuenow', '1');
    expect(screen.getByRole('list', { name: 'วันนี้' })).toBeInTheDocument();
  });

  it('keeps progressbar recordedCount and list items aligned when a recorded row lacks occurredAt', () => {
    render(
      <AttendanceTimeline
        attendance={{
          shift: 'Day',
          events: [],
          actions: [
            { eventType: 'ShiftIn', state: 'recorded' },
            { eventType: 'ShiftOut', state: 'pending' },
          ],
        }}
        next="ShiftIn"
      />,
    );

    const progress = screen.getByRole('progressbar', { name: 'ความคืบหน้าการลงเวลา' });
    expect(progress).toHaveAttribute('aria-valuenow', '0');
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('เข้างาน');
    expect(items[0].querySelector('svg')).not.toBeInTheDocument();
  });
});
