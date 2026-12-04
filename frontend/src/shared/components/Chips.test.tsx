import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Badge, EditedMark } from './Badge';
import { Note } from './Note';
import { StatusChip } from './StatusChip';
import { buttonClass } from './styles';

describe('chips, flags and notes (Enterprise Light, #122)', () => {
  it('a status chip and a flag read as their words only; their icons are decoration', () => {
    const { container } = render(
      <p>
        <StatusChip status="Rework" fixed />
        <Badge kind="late">ส่งช้า 20 นาที</Badge>
      </p>,
    );

    expect(container.firstChild).toHaveTextContent(/^ต้องแก้ไขส่งช้า 20 นาที$/);
    for (const icon of container.querySelectorAll('svg')) expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('the edited mark says who changed the time', () => {
    render(<EditedMark />);

    expect(screen.getByRole('img', { name: 'แก้โดยแอดมิน' })).toHaveTextContent('แก้');
  });

  it('an error note offers ลองอีกครั้ง only when it can be tried again', async () => {
    const retry = vi.fn();
    const { rerender } = render(<Note tone="error">โหลดไม่สำเร็จ</Note>);
    expect(screen.queryByRole('button', { name: 'ลองอีกครั้ง' })).not.toBeInTheDocument();

    rerender(
      <Note tone="error" onRetry={retry}>
        โหลดไม่สำเร็จ
      </Note>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'ลองอีกครั้ง' }));

    expect(retry).toHaveBeenCalledOnce();
    expect(screen.getByRole('alert')).toHaveTextContent('โหลดไม่สำเร็จ');
  });

  it('StatusChip defaults to dot appearance with hidden marker and supports solid urgent appearance', () => {
    const { container, rerender } = render(<StatusChip status="Overdue" />);
    expect(container.firstChild).toHaveTextContent('เลยเวลา');
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeInTheDocument();

    rerender(<StatusChip status="Rework" appearance="solid" />);
    expect(container.firstChild).toHaveTextContent('ต้องแก้ไข');
    const icons = container.querySelectorAll('svg');
    expect(icons.length).toBeGreaterThan(0);
    for (const icon of icons) expect(icon).toHaveAttribute('aria-hidden', 'true');
  });

  it('buttonClass supports the signal variant for priority actions', () => {
    expect(buttonClass('signal', 'desk')).toContain('bg-signal-text');
  });
});
