export const ROUTE_META: Record<string, { title: string; section: string }> = {
  '/dashboard': { title: 'Overview', section: 'Operations' },
  '/payments': { title: 'Payments', section: 'Transactions' },
  '/audit': { title: 'Audit Trail', section: 'Compliance' },
  '/dlq': { title: 'Dead Letter Queue', section: 'Resilience' },
  '/monitoring': { title: 'System Health', section: 'Infrastructure' },
};

export function getRouteMeta(pathname: string) {
  if (pathname.startsWith('/payments/') && pathname !== '/payments') {
    return { title: 'Payment Detail', section: 'Transactions' };
  }
  return ROUTE_META[pathname] ?? { title: 'PaymentFlow', section: 'Operations' };
}
