export interface DashboardSummary {
  totalPayments: number;
  approvedPayments: number;
  rejectedPayments: number;
  dlqMessages: number;
}

export interface PaymentsPerHourPoint {
  hour: string;
  count: number;
}

export interface ApprovalRatePoint {
  date: string;
  rate: number;
}

export interface RealtimeEvent {
  id: string;
  eventType: string;
  paymentId: string;
  correlationId: string;
  timestamp: string;
  message: string;
}
