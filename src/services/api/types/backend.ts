export type BackendPaymentStatus =
  | 'Pending'
  | 'FraudAnalysis'
  | 'Approved'
  | 'Rejected'
  | 'Failed'
  | 0
  | 1
  | 2
  | 3
  | 4;

export interface BackendPaginatedResponse<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface BackendPaymentListItem {
  id: string;
  customerId: string;
  amount: number;
  status: BackendPaymentStatus;
  correlationId: string | null;
  createdAtUtc: string;
  updatedAtUtc: string;
}

export interface BackendPaymentTimelineStep {
  id: string;
  label: string;
  eventType: string;
  status: 'completed' | 'pending' | 'failed' | 'skipped';
  timestamp: string | null;
  description?: string | null;
}

export interface BackendPaymentDetails extends BackendPaymentListItem {
  timeline: BackendPaymentTimelineStep[];
}

export interface BackendAuditEvent {
  eventId: string;
  correlationId: string;
  eventType: string;
  timestamp: string;
  paymentId: string | null;
  payload: string | null;
}

export interface BackendDashboardSummary {
  totalPayments: number;
  approvedPayments: number;
  rejectedPayments: number;
  dlqMessages: number;
}

export interface BackendPaymentsPerHourPoint {
  hour: string;
  count: number;
}

export interface BackendApprovalRatePoint {
  date: string;
  rate: number;
}

export interface BackendErrorResponse {
  statusCode: number;
  message: string;
  detail?: string;
}
