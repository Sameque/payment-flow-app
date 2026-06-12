export interface DlqMessage {
  id: string;
  queue: string;
  failureReason: string;
  createdAt: string;
  correlationId?: string;
  paymentId?: string;
  retryCount: number;
}
