import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ErrorState } from '@/app/components/common/ErrorState';
import { EmptyState } from '@/app/components/common/EmptyState';
import { LoadingState } from '@/app/components/common/LoadingState';
import { StatusBadge } from '@/app/components/common/StatusBadge';
import { DataTable, type Column } from '@/app/components/tables/DataTable';
import { Pagination } from '@/app/components/tables/Pagination';
import { usePayments } from '@/hooks/usePayments';
import type { Payment, PaymentStatus } from '@/models/payment';
import { DEFAULT_PAGE_SIZE } from '@/shared/constants/api';
import { formatCurrency, formatDate } from '@/shared/helpers/format';

const STATUS_OPTIONS: { value: PaymentStatus | ''; label: string }[] = [
  { value: '', label: 'All statuses' },
  { value: 'Pending', label: 'Pending' },
  { value: 'FraudApproved', label: 'Fraud approved' },
  { value: 'FraudRejected', label: 'Fraud rejected' },
  { value: 'Approved', label: 'Approved' },
  { value: 'Rejected', label: 'Rejected' },
  { value: 'NotificationSent', label: 'Completed' },
];

const columns: Column<Payment>[] = [
  {
    key: 'id',
    header: 'Payment ID',
    render: (p) => <span className="font-mono text-[12px]">{p.id}</span>,
  },
  {
    key: 'customerId',
    header: 'Customer',
    render: (p) => <span className="font-mono text-[12px] text-ink-muted dark:text-ink-muted-dark">{p.customerId}</span>,
  },
  {
    key: 'amount',
    header: 'Amount',
    render: (p) => <span className="tabular-nums">{formatCurrency(p.amount, p.currency)}</span>,
  },
  {
    key: 'status',
    header: 'Status',
    render: (p) => <StatusBadge status={p.status} />,
  },
  {
    key: 'createdAt',
    header: 'Created',
    render: (p) => <span className="text-ink-muted dark:text-ink-muted-dark">{formatDate(p.createdAt)}</span>,
  },
];

export default function Payments() {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<PaymentStatus | ''>('');
  const [searchInput, setSearchInput] = useState('');

  const { data, isLoading, isError, refetch } = usePayments({
    page,
    pageSize: DEFAULT_PAGE_SIZE,
    search: search || undefined,
    status: status || undefined,
  });

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  if (isLoading) return <LoadingState message="loading payments" />;
  if (isError) return <ErrorState message="Payment ledger unavailable." onRetry={() => refetch()} />;

  return (
    <div className="panel">
      <div className="p-4 border-b border-line dark:border-line-dark flex flex-col lg:flex-row gap-3">
        <form onSubmit={handleSearch} className="flex-1 flex gap-2">
          <input
            type="search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Payment ID, customer ID, correlation ID…"
            className="input-field flex-1 font-mono text-[13px]"
            aria-label="Search payments"
          />
          <button type="submit" className="btn-primary shrink-0">
            Search
          </button>
        </form>
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value as PaymentStatus | '');
            setPage(1);
          }}
          className="input-field lg:w-48"
          aria-label="Filter by status"
        >
          {STATUS_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {data!.items.length === 0 ? (
        <EmptyState title="No matching payments" description="Adjust filters or search terms." />
      ) : (
        <>
          <DataTable
            columns={columns}
            data={data!.items}
            keyExtractor={(p) => p.id}
            onRowClick={(p) => navigate(`/payments/${p.id}`)}
          />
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
