import type { PaymentStatus } from '@/models/payment';

export const STATUS_LABELS: Record<PaymentStatus, string> = {
  Pending: 'Pending',
  FraudApproved: 'Fraud Approved',
  FraudRejected: 'Fraud Rejected',
  Approved: 'Approved',
  Rejected: 'Rejected',
  NotificationSent: 'Completed',
};

export const STATUS_COLORS: Record<PaymentStatus, string> = {
  Pending: 'bg-warning-muted text-warning border-warning/25',
  FraudApproved: 'bg-info-muted text-info border-info/25',
  FraudRejected: 'bg-danger-muted text-danger border-danger/25',
  Approved: 'bg-success-muted text-success border-success/25',
  Rejected: 'bg-danger-muted text-danger border-danger/25',
  NotificationSent: 'bg-success-muted text-success border-success/25',
};

export function getStatusLabel(status: PaymentStatus): string {
  return STATUS_LABELS[status];
}

export function getStatusColor(status: PaymentStatus): string {
  return STATUS_COLORS[status];
}
