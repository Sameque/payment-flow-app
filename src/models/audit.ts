export interface AuditEvent {
  eventId: string;
  correlationId: string;
  eventType: string;
  timestamp: string;
  paymentId?: string;
  payload?: string;
}

export interface AuditFilter {
  correlationId?: string;
  eventType?: string;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  pageSize?: number;
}
