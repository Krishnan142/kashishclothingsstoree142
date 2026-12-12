import clsx from 'clsx';

import type { OrderStatusTone } from '@/lib/orders';

const tones: Record<OrderStatusTone, string> = {
  success: 'bg-green-100 text-green-800',
  pending: 'bg-amber-100 text-amber-800',
  neutral: 'bg-slate-100 text-slate-700',
  danger: 'bg-red-100 text-red-700'
};

export default function StatusBadge({
  label,
  tone,
  className
}: {
  label: string;
  tone: OrderStatusTone;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
        tones[tone],
        className
      )}
    >
      {label}
    </span>
  );
}
