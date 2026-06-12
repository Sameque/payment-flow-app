export const PAYMENT_EVENT_TYPES = [
  'PaymentCreated',
  'FraudApproved',
  'FraudRejected',
  'PaymentApproved',
  'PaymentRejected',
  'NotificationSent',
] as const;

export type PaymentEventType = (typeof PAYMENT_EVENT_TYPES)[number];

export const EVENT_TYPE_LABELS: Record<PaymentEventType, string> = {
  PaymentCreated: 'Payment Created',
  FraudApproved: 'Fraud Approved',
  FraudRejected: 'Fraud Rejected',
  PaymentApproved: 'Payment Approved',
  PaymentRejected: 'Payment Rejected',
  NotificationSent: 'Notification Sent',
};
