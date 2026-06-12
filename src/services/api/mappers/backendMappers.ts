import type { AuditEvent } from '@/models/audit';
import type {
  ApprovalRatePoint,
  DashboardSummary,
  PaymentsPerHourPoint,
} from '@/models/dashboard';
import type {
  Payment,
  PaymentDetails,
  PaymentStatus,
  PaymentTimelineStep,
} from '@/models/payment';
import type { PaginatedResponse } from '@/shared/types/api';
import type {
  BackendApprovalRatePoint,
  BackendAuditEvent,
  BackendDashboardSummary,
  BackendPaginatedResponse,
  BackendPaymentDetails,
  BackendPaymentListItem,
  BackendPaymentStatus,
  BackendPaymentsPerHourPoint,
} from '@/services/api/types/backend';

const BACKEND_STATUS_BY_NUMBER: Record<number, string> = {
  0: 'Pending',
  1: 'FraudAnalysis',
  2: 'Approved',
  3: 'Rejected',
  4: 'Failed',
};

export function normalizeBackendStatus(status: BackendPaymentStatus): string {
  if (typeof status === 'number') {
    return BACKEND_STATUS_BY_NUMBER[status] ?? 'Pending';
  }
  return status;
}

export function mapBackendStatusToFrontend(status: BackendPaymentStatus): PaymentStatus {
  switch (normalizeBackendStatus(status)) {
    case 'Pending':
    case 'FraudAnalysis':
      return 'Pending';
    case 'Approved':
      return 'Approved';
    case 'Rejected':
    case 'Failed':
      return 'Rejected';
    default:
      return 'Pending';
  }
}

export function mapFrontendStatusFilter(status: PaymentStatus): BackendPaymentStatus | undefined {
  switch (status) {
    case 'Pending':
      return 'Pending';
    case 'FraudApproved':
    case 'FraudRejected':
      return 'FraudAnalysis';
    case 'Approved':
    case 'NotificationSent':
      return 'Approved';
    case 'Rejected':
      return 'Rejected';
    default:
      return undefined;
  }
}

export function toBackendEventType(eventType: string): string {
  if (!eventType) return eventType;
  return eventType.endsWith('Event') ? eventType : `${eventType}Event`;
}

export function fromBackendEventType(eventType: string): string {
  return eventType.endsWith('Event') ? eventType.slice(0, -5) : eventType;
}

function mapPaymentBase(item: BackendPaymentListItem): Omit<Payment, 'status'> & { status: PaymentStatus } {
  return {
    id: item.id,
    customerId: item.customerId,
    amount: item.amount,
    currency: 'BRL',
    status: mapBackendStatusToFrontend(item.status),
    correlationId: item.correlationId ?? '',
    createdAt: item.createdAtUtc,
    updatedAt: item.updatedAtUtc,
  };
}

export function mapBackendPayment(item: BackendPaymentListItem): Payment {
  return mapPaymentBase(item);
}

function mapTimelineStep(step: BackendPaymentDetails['timeline'][number]): PaymentTimelineStep {
  return {
    id: step.id,
    label: step.label,
    eventType: fromBackendEventType(step.eventType),
    status: step.status,
    timestamp: step.timestamp,
    description: step.description ?? undefined,
  };
}

export function mapBackendPaymentDetails(item: BackendPaymentDetails): PaymentDetails {
  const payment = mapPaymentBase(item);
  const hasNotification = item.timeline.some(
    (step) => step.eventType === 'NotificationSentEvent' && step.status === 'completed',
  );

  return {
    ...payment,
    status: hasNotification ? 'NotificationSent' : payment.status,
    timeline: item.timeline.map(mapTimelineStep),
  };
}

export function mapBackendPaginatedPayments(
  response: BackendPaginatedResponse<BackendPaymentListItem>,
): PaginatedResponse<Payment> {
  return {
    items: response.items.map(mapBackendPayment),
    totalCount: response.totalCount,
    page: response.page,
    pageSize: response.pageSize,
    totalPages: response.totalPages,
  };
}

export function mapBackendAuditEvent(event: BackendAuditEvent): AuditEvent {
  return {
    eventId: event.eventId,
    correlationId: event.correlationId,
    eventType: fromBackendEventType(event.eventType),
    timestamp: event.timestamp,
    paymentId: event.paymentId ?? undefined,
    payload: event.payload ?? undefined,
  };
}

export function mapBackendPaginatedAudit(
  response: BackendPaginatedResponse<BackendAuditEvent>,
): PaginatedResponse<AuditEvent> {
  return {
    items: response.items.map(mapBackendAuditEvent),
    totalCount: response.totalCount,
    page: response.page,
    pageSize: response.pageSize,
    totalPages: response.totalPages,
  };
}

export function mapBackendDashboardSummary(summary: BackendDashboardSummary): DashboardSummary {
  return {
    totalPayments: summary.totalPayments,
    approvedPayments: summary.approvedPayments,
    rejectedPayments: summary.rejectedPayments,
    dlqMessages: summary.dlqMessages,
  };
}

export function mapBackendPaymentsPerHour(
  points: BackendPaymentsPerHourPoint[],
): PaymentsPerHourPoint[] {
  return points.map((point) => ({ hour: point.hour, count: point.count }));
}

export function mapBackendApprovalRate(points: BackendApprovalRatePoint[]): ApprovalRatePoint[] {
  return points.map((point) => ({ date: point.date, rate: point.rate }));
}
