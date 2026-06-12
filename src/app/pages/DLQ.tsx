import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ErrorState } from '@/app/components/common/ErrorState';
import { EmptyState } from '@/app/components/common/EmptyState';
import { LoadingState } from '@/app/components/common/LoadingState';
import { DataTable, type Column } from '@/app/components/tables/DataTable';
import { useDeleteDlqMessage, useDlqMessages, useReplayDlqMessage } from '@/hooks/useDlq';
import type { DlqMessage } from '@/models/dlq';
import { formatDate, truncateId } from '@/shared/helpers/format';

export default function DLQ() {
  const { data, isLoading, isError, refetch } = useDlqMessages();
  const replayMutation = useReplayDlqMessage();
  const deleteMutation = useDeleteDlqMessage();
  const [actionId, setActionId] = useState<string | null>(null);

  const handleReplay = async (id: string) => {
    setActionId(id);
    try {
      await replayMutation.mutateAsync(id);
    } finally {
      setActionId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Permanently remove this message from the queue?')) return;
    setActionId(id);
    try {
      await deleteMutation.mutateAsync(id);
    } finally {
      setActionId(null);
    }
  };

  const columns: Column<DlqMessage>[] = [
    {
      key: 'id',
      header: 'Message ID',
      render: (m) => <span className="font-mono text-[12px]">{m.id}</span>,
    },
    {
      key: 'queue',
      header: 'Queue',
      render: (m) => (
        <span className="font-mono text-[11px] px-2 py-0.5 border border-warning/30 text-warning bg-warning-muted">
          {m.queue}
        </span>
      ),
    },
    {
      key: 'failureReason',
      header: 'Failure',
      render: (m) => (
        <span className="text-ink-muted dark:text-ink-muted-dark max-w-xs truncate block" title={m.failureReason}>
          {m.failureReason}
        </span>
      ),
    },
    {
      key: 'paymentId',
      header: 'Payment',
      render: (m) =>
        m.paymentId ? (
          <Link to={`/payments/${m.paymentId}`} className="font-mono text-[12px] text-accent dark:text-accent-dark hover:underline">
            {truncateId(m.paymentId)}
          </Link>
        ) : (
          <span className="text-ink-faint">—</span>
        ),
    },
    {
      key: 'retryCount',
      header: 'Retries',
      render: (m) => <span className="tabular-nums font-mono text-[12px]">{m.retryCount}</span>,
    },
    {
      key: 'createdAt',
      header: 'Queued at',
      render: (m) => <span className="text-ink-muted dark:text-ink-muted-dark">{formatDate(m.createdAt)}</span>,
    },
    {
      key: 'actions',
      header: '',
      render: (m) => {
        const busy = actionId === m.id;
        return (
          <div className="flex items-center gap-2 justify-end">
            <button
              type="button"
              onClick={() => handleReplay(m.id)}
              disabled={busy}
              className="text-[12px] text-accent dark:text-accent-dark hover:underline disabled:opacity-40"
            >
              {busy && replayMutation.isPending ? 'Replaying…' : 'Replay'}
            </button>
            <button
              type="button"
              onClick={() => handleDelete(m.id)}
              disabled={busy}
              className="text-[12px] text-danger hover:underline disabled:opacity-40"
            >
              Delete
            </button>
          </div>
        );
      },
    },
  ];

  if (isLoading) return <LoadingState message="loading dlq" />;
  if (isError) return <ErrorState message="DLQ feed unavailable." onRetry={() => refetch()} />;

  return (
    <div className="panel">
      {!data || data.length === 0 ? (
        <EmptyState title="Queue is empty" description="No failed messages pending intervention." />
      ) : (
        <DataTable columns={columns} data={data} keyExtractor={(m) => m.id} />
      )}
    </div>
  );
}
