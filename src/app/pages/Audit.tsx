import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ErrorState } from '@/app/components/common/ErrorState';
import { EmptyState } from '@/app/components/common/EmptyState';
import { LoadingState } from '@/app/components/common/LoadingState';
import { DataTable, type Column } from '@/app/components/tables/DataTable';
import { Pagination } from '@/app/components/tables/Pagination';
import { useAuditEvents } from '@/hooks/useAudit';
import type { AuditEvent } from '@/models/audit';
import { PAYMENT_EVENT_TYPES } from '@/shared/constants/eventTypes';
import { DEFAULT_PAGE_SIZE } from '@/shared/constants/api';
import { formatDate, truncateId } from '@/shared/helpers/format';

const columns: Column<AuditEvent>[] = [
  {
    key: 'eventId',
    header: 'Event ID',
    render: (e) => <span className="font-mono text-[12px]">{truncateId(e.eventId, 12)}</span>,
  },
  {
    key: 'correlationId',
    header: 'Correlation',
    render: (e) => <span className="font-mono text-[12px] text-ink-muted dark:text-ink-muted-dark">{truncateId(e.correlationId, 12)}</span>,
  },
  {
    key: 'eventType',
    header: 'Type',
    render: (e) => (
      <span className="inline-block px-2 py-0.5 text-[11px] font-mono border border-line dark:border-line-dark text-ink-muted dark:text-ink-muted-dark">
        {e.eventType}
      </span>
    ),
  },
  {
    key: 'timestamp',
    header: 'Timestamp',
    render: (e) => <span className="text-ink-muted dark:text-ink-muted-dark">{formatDate(e.timestamp)}</span>,
  },
  {
    key: 'paymentId',
    header: 'Payment',
    render: (e) =>
      e.paymentId ? (
        <Link
          to={`/payments/${e.paymentId}`}
          className="font-mono text-[12px] text-accent dark:text-accent-dark hover:underline"
          onClick={(ev) => ev.stopPropagation()}
        >
          {truncateId(e.paymentId)}
        </Link>
      ) : (
        <span className="text-ink-faint">—</span>
      ),
  },
];

export default function Audit() {
  const [page, setPage] = useState(1);
  const [correlationId, setCorrelationId] = useState('');
  const [eventType, setEventType] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const { data, isLoading, isError, refetch } = useAuditEvents({
    page,
    pageSize: DEFAULT_PAGE_SIZE,
    correlationId: correlationId || undefined,
    eventType: eventType || undefined,
    dateFrom: dateFrom || undefined,
    dateTo: dateTo ? `${dateTo}T23:59:59` : undefined,
  });

  const resetPage = () => setPage(1);

  if (isLoading) return <LoadingState message="loading audit log" />;
  if (isError) return <ErrorState message="Audit log unavailable." onRetry={() => refetch()} />;

  return (
    <div className="panel">
      <div className="p-4 border-b border-line dark:border-line-dark grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <input
          type="text"
          value={correlationId}
          onChange={(e) => { setCorrelationId(e.target.value); resetPage(); }}
          placeholder="Correlation ID"
          className="input-field font-mono text-[13px]"
          aria-label="Filter by correlation ID"
        />
        <select
          value={eventType}
          onChange={(e) => { setEventType(e.target.value); resetPage(); }}
          className="input-field"
          aria-label="Filter by event type"
        >
          <option value="">All event types</option>
          {PAYMENT_EVENT_TYPES.map((type) => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => { setDateFrom(e.target.value); resetPage(); }}
          className="input-field"
          aria-label="Date from"
        />
        <input
          type="date"
          value={dateTo}
          onChange={(e) => { setDateTo(e.target.value); resetPage(); }}
          className="input-field"
          aria-label="Date to"
        />
      </div>

      {data!.items.length === 0 ? (
        <EmptyState title="No audit events" description="Broaden the filter window." />
      ) : (
        <>
          <DataTable columns={columns} data={data!.items} keyExtractor={(e) => e.eventId} />
          <Pagination
            page={data!.page}
            totalPages={data!.totalPages}
            totalCount={data!.totalCount}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
