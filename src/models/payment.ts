export type PaymentStatus =
  | 'Pending'
  | 'FraudApproved'
  | 'FraudRejected'
  | 'Approved'
  | 'Rejected'
  | 'NotificationSent';

export interface Payment {
  id: string;
  customerId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  correlationId: string;
  createdAt: string;
  updatedAt: string;
}

export type TimelineStepStatus = 'completed' | 'pending' | 'failed' | 'skipped';

export interface PaymentTimelineStep {
  id: string;
  label: string;
  eventType: string;
  status: TimelineStepStatus;
  timestamp: string | null;
  description?: string;
}

export interface PaymentDetails extends Payment {
  timeline: PaymentTimelineStep[];
}

export interface PaymentsFilter {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: PaymentStatus | '';
}
