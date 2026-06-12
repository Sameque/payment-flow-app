import type { AuditEvent } from '@/models/audit';
import type { DashboardSummary, ApprovalRatePoint, PaymentsPerHourPoint } from '@/models/dashboard';
import type { DlqMessage } from '@/models/dlq';
import type { MonitoringSummary } from '@/models/monitoring';
import type { Payment, PaymentDetails, PaymentStatus, PaymentTimelineStep } from '@/models/payment';

const now = Date.now();
const hoursAgo = (h: number) => new Date(now - h * 3600000).toISOString();
export const MOCK_PAYMENTS: Payment[] = [
  { id: 'pay-001', customerId: 'cust-1001', amount: 1500.0, currency: 'BRL', status: 'Approved', correlationId: 'corr-a1b2c3d4', createdAt: hoursAgo(2), updatedAt: hoursAgo(1.5) },
  { id: 'pay-002', customerId: 'cust-1002', amount: 320.5, currency: 'BRL', status: 'Rejected', correlationId: 'corr-e5f6g7h8', createdAt: hoursAgo(3), updatedAt: hoursAgo(2.8) },
  { id: 'pay-003', customerId: 'cust-1003', amount: 89.99, currency: 'BRL', status: 'NotificationSent', correlationId: 'corr-i9j0k1l2', createdAt: hoursAgo(1), updatedAt: hoursAgo(0.5) },
  { id: 'pay-004', customerId: 'cust-1004', amount: 2500.0, currency: 'BRL', status: 'Pending', correlationId: 'corr-m3n4o5p6', createdAt: hoursAgo(0.5), updatedAt: hoursAgo(0.5) },
  { id: 'pay-005', customerId: 'cust-1005', amount: 450.0, currency: 'BRL', status: 'FraudRejected', correlationId: 'corr-q7r8s9t0', createdAt: hoursAgo(5), updatedAt: hoursAgo(4.5) },
  { id: 'pay-006', customerId: 'cust-1006', amount: 780.25, currency: 'BRL', status: 'FraudApproved', correlationId: 'corr-u1v2w3x4', createdAt: hoursAgo(4), updatedAt: hoursAgo(3.5) },
  { id: 'pay-007', customerId: 'cust-1007', amount: 120.0, currency: 'BRL', status: 'Approved', correlationId: 'corr-y5z6a7b8', createdAt: hoursAgo(6), updatedAt: hoursAgo(5.5) },
  { id: 'pay-008', customerId: 'cust-1008', amount: 999.99, currency: 'BRL', status: 'Rejected', correlationId: 'corr-c9d0e1f2', createdAt: hoursAgo(8), updatedAt: hoursAgo(7.5) },
  { id: 'pay-009', customerId: 'cust-1009', amount: 55.0, currency: 'BRL', status: 'NotificationSent', correlationId: 'corr-g3h4i5j6', createdAt: hoursAgo(10), updatedAt: hoursAgo(9) },
  { id: 'pay-010', customerId: 'cust-1010', amount: 3400.0, currency: 'BRL', status: 'Approved', correlationId: 'corr-k7l8m9n0', createdAt: hoursAgo(12), updatedAt: hoursAgo(11) },
  { id: 'pay-011', customerId: 'cust-1011', amount: 210.0, currency: 'BRL', status: 'Pending', correlationId: 'corr-o1p2q3r4', createdAt: hoursAgo(0.2), updatedAt: hoursAgo(0.2) },
  { id: 'pay-012', customerId: 'cust-1012', amount: 675.5, currency: 'BRL', status: 'Approved', correlationId: 'corr-s5t6u7v8', createdAt: hoursAgo(14), updatedAt: hoursAgo(13) },
];

function buildTimeline(status: PaymentStatus): PaymentTimelineStep[] {
  const steps: PaymentTimelineStep[] = [
    { id: '1', label: 'Payment Created', eventType: 'PaymentCreated', status: 'completed', timestamp: hoursAgo(3) },
    { id: '2', label: 'Fraud Check', eventType: 'FraudApproved', status: 'pending', timestamp: null },
    { id: '3', label: 'Processor', eventType: 'PaymentApproved', status: 'pending', timestamp: null },
    { id: '4', label: 'Notification Sent', eventType: 'NotificationSent', status: 'pending', timestamp: null },
  ];

  if (status === 'FraudRejected') {
    steps[1] = { ...steps[1], label: 'Fraud Rejected', eventType: 'FraudRejected', status: 'failed', timestamp: hoursAgo(2.5) };
    steps[2] = { ...steps[2], status: 'skipped' };
    steps[3] = { ...steps[3], status: 'skipped' };
  } else if (status === 'Rejected') {
    steps[1] = { ...steps[1], status: 'completed', timestamp: hoursAgo(2.5) };
    steps[2] = { ...steps[2], label: 'Processor Rejected', eventType: 'PaymentRejected', status: 'failed', timestamp: hoursAgo(2) };
    steps[3] = { ...steps[3], status: 'skipped' };
  } else if (status === 'Pending') {
    steps[1] = { ...steps[1], status: 'pending' };
    steps[2] = { ...steps[2], status: 'pending' };
    steps[3] = { ...steps[3], status: 'pending' };
  } else if (status === 'FraudApproved') {
    steps[1] = { ...steps[1], status: 'completed', timestamp: hoursAgo(2.5) };
    steps[2] = { ...steps[2], status: 'pending' };
    steps[3] = { ...steps[3], status: 'pending' };
  } else {
    steps[1] = { ...steps[1], status: 'completed', timestamp: hoursAgo(2.5) };
    steps[2] = { ...steps[2], status: 'completed', timestamp: hoursAgo(2) };
    steps[3] = { ...steps[3], status: 'completed', timestamp: hoursAgo(1.5) };
  }

  return steps;
}

export function getMockPaymentDetails(id: string): PaymentDetails | null {
  const payment = MOCK_PAYMENTS.find((p) => p.id === id);
  if (!payment) return null;
  return { ...payment, timeline: buildTimeline(payment.status) };
}

export const MOCK_DASHBOARD_SUMMARY: DashboardSummary = {
  totalPayments: 12847,
  approvedPayments: 11203,
  rejectedPayments: 1342,
  dlqMessages: 23,
};

export const MOCK_PAYMENTS_PER_HOUR: PaymentsPerHourPoint[] = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, '0')}:00`,
  count: Math.floor(Math.random() * 80) + 20,
}));

export const MOCK_APPROVAL_RATE: ApprovalRatePoint[] = Array.from({ length: 7 }, (_, i) => ({
  date: new Date(now - (6 - i) * 86400000).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }),
  rate: 85 + Math.random() * 10,
}));

export const MOCK_AUDIT_EVENTS: AuditEvent[] = MOCK_PAYMENTS.flatMap((p, i) => [
  {
    eventId: `evt-${i * 3 + 1}`,
    correlationId: p.correlationId,
    eventType: 'PaymentCreated',
    timestamp: p.createdAt,
    paymentId: p.id,
  },
  {
    eventId: `evt-${i * 3 + 2}`,
    correlationId: p.correlationId,
    eventType: p.status === 'FraudRejected' ? 'FraudRejected' : 'FraudApproved',
    timestamp: hoursAgo(i + 1),
    paymentId: p.id,
  },
  {
    eventId: `evt-${i * 3 + 3}`,
    correlationId: p.correlationId,
    eventType: p.status === 'Rejected' ? 'PaymentRejected' : 'PaymentApproved',
    timestamp: hoursAgo(i + 0.5),
    paymentId: p.id,
  },
]);

export let MOCK_DLQ_MESSAGES: DlqMessage[] = [
  { id: 'dlq-001', queue: 'payment-processor', failureReason: 'Connection timeout to acquirer gateway', createdAt: hoursAgo(1), correlationId: 'corr-a1b2c3d4', paymentId: 'pay-001', retryCount: 3 },
  { id: 'dlq-002', queue: 'fraud-check', failureReason: 'Fraud service returned 503', createdAt: hoursAgo(2), correlationId: 'corr-m3n4o5p6', paymentId: 'pay-004', retryCount: 1 },
  { id: 'dlq-003', queue: 'notification', failureReason: 'SMTP relay rejected message', createdAt: hoursAgo(4), correlationId: 'corr-i9j0k1l2', paymentId: 'pay-003', retryCount: 5 },
  { id: 'dlq-004', queue: 'payment-processor', failureReason: 'Invalid merchant configuration', createdAt: hoursAgo(6), correlationId: 'corr-q7r8s9t0', paymentId: 'pay-005', retryCount: 2 },
  { id: 'dlq-005', queue: 'audit-writer', failureReason: 'Database write timeout', createdAt: hoursAgo(8), correlationId: 'corr-e5f6g7h8', paymentId: 'pay-002', retryCount: 4 },
];

export const MOCK_MONITORING: MonitoringSummary = {
  systemStatus: 'healthy',
  totalThroughput: 1247,
  totalErrors: 12,
  workers: [
    { name: 'Payment API', status: 'healthy', lastExecution: hoursAgo(0.01), errorCount: 0, eventThroughput: 342 },
    { name: 'Fraud Worker', status: 'healthy', lastExecution: hoursAgo(0.02), errorCount: 2, eventThroughput: 298 },
    { name: 'Processor Worker', status: 'degraded', lastExecution: hoursAgo(0.05), errorCount: 5, eventThroughput: 256 },
    { name: 'Notification Worker', status: 'healthy', lastExecution: hoursAgo(0.03), errorCount: 1, eventThroughput: 189 },
    { name: 'Audit Writer', status: 'healthy', lastExecution: hoursAgo(0.01), errorCount: 0, eventThroughput: 412 },
    { name: 'DLQ Handler', status: 'healthy', lastExecution: hoursAgo(0.1), errorCount: 4, eventThroughput: 50 },
  ],
};

export function filterMockPayments(params: {
  page: number;
  pageSize: number;
  search?: string;
  status?: string;
}) {
  let filtered = [...MOCK_PAYMENTS];

  if (params.search) {
    const q = params.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.id.toLowerCase().includes(q) ||
        p.customerId.toLowerCase().includes(q) ||
        p.correlationId.toLowerCase().includes(q),
    );
  }

  if (params.status) {
    filtered = filtered.filter((p) => p.status === params.status);
  }

  const totalCount = filtered.length;
  const totalPages = Math.ceil(totalCount / params.pageSize);
  const start = (params.page - 1) * params.pageSize;
  const items = filtered.slice(start, start + params.pageSize);

  return { items, totalCount, page: params.page, pageSize: params.pageSize, totalPages };
}

export function filterMockAudit(params: {
  page: number;
  pageSize: number;
  correlationId?: string;
  eventType?: string;
  dateFrom?: string;
  dateTo?: string;
}) {
  let filtered = [...MOCK_AUDIT_EVENTS];

  if (params.correlationId) {
    filtered = filtered.filter((e) =>
      e.correlationId.toLowerCase().includes(params.correlationId!.toLowerCase()),
    );
  }

  if (params.eventType) {
    filtered = filtered.filter((e) => e.eventType === params.eventType);
  }

  if (params.dateFrom) {
    filtered = filtered.filter((e) => new Date(e.timestamp) >= new Date(params.dateFrom!));
  }

  if (params.dateTo) {
    filtered = filtered.filter((e) => new Date(e.timestamp) <= new Date(params.dateTo!));
  }

  filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const totalCount = filtered.length;
  const totalPages = Math.ceil(totalCount / params.pageSize);
  const start = (params.page - 1) * params.pageSize;

  return {
    items: filtered.slice(start, start + params.pageSize),
    totalCount,
    page: params.page,
    pageSize: params.pageSize,
    totalPages,
  };
}

export function removeMockDlqMessage(id: string): boolean {
  const index = MOCK_DLQ_MESSAGES.findIndex((m) => m.id === id);
  if (index === -1) return false;
  MOCK_DLQ_MESSAGES = MOCK_DLQ_MESSAGES.filter((m) => m.id !== id);
  return true;
}

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

export { delay };
