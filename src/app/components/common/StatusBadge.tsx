import type { PaymentStatus } from '@/models/payment';
import { getStatusColor, getStatusLabel } from '@/shared/helpers/status';

interface StatusBadgeProps {
  status: PaymentStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex px-2 py-0.5 text-[11px] font-medium tracking-wide border ${getStatusColor(status)}`}
    >
      {getStatusLabel(status)}
    </span>
  );
}
