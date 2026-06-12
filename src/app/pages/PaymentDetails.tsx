import { Link, useParams } from 'react-router-dom';
import { IconChevronLeft } from '@/app/components/common/Icons';
import { ErrorState } from '@/app/components/common/ErrorState';
import { LoadingState } from '@/app/components/common/LoadingState';
import { StatusBadge } from '@/app/components/common/StatusBadge';
import { PaymentTimeline } from '@/app/components/timeline/PaymentTimeline';
import { usePaymentDetails } from '@/hooks/usePayments';
import { formatCurrency, formatDate } from '@/shared/helpers/format';

export default function PaymentDetails() {
  const { id } = useParams<{ id: string }>();
  const { data: payment, isLoading, isError, refetch } = usePaymentDetails(id ?? '');

  if (isLoading) return <LoadingState message="loading payment" />;
  if (isError || !payment) {
    return <ErrorState message="Payment record not found." onRetry={() => refetch()} />;
  }

  return (
    <div className="space-y-4">
      <Link
        to="/payments"
        className="inline-flex items-center gap-1 text-[13px] text-ink-muted dark:text-ink-muted-dark hover:text-ink dark:hover:text-ink-dark transition-colors"
      >
        <IconChevronLeft width={14} height={14} />
        Back to ledger
      </Link>

      <div className="flex items-start justify-between gap-4 pb-4 border-b border-line dark:border-line-dark">
        <div>
          <p className="label-caps">Payment record</p>
          <p className="font-mono text-sm text-ink dark:text-ink-dark mt-1">{payment.id}</p>
        </div>
        <StatusBadge status={payment.status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="space-y-4">
          <div className="panel p-5">
            <p className="label-caps mb-4">Transaction data</p>
            <dl className="space-y-4">
              {[
                { label: 'Customer', value: payment.customerId, mono: true },
                { label: 'Amount', value: formatCurrency(payment.amount, payment.currency), mono: false },
                { label: 'Correlation', value: payment.correlationId, mono: true },
                { label: 'Created', value: formatDate(payment.createdAt), mono: false },
                { label: 'Updated', value: formatDate(payment.updatedAt), mono: false },
              ].map(({ label, value, mono }) => (
                <div key={label}>
                  <dt className="label-caps">{label}</dt>
                  <dd className={`text-[13px] mt-1 ${mono ? 'font-mono break-all' : 'tabular-nums'}`}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="lg:col-span-2">
          <PaymentTimeline steps={payment.timeline} />
        </div>
      </div>
    </div>
  );
}
