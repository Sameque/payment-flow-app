import { ErrorState } from '@/app/components/common/ErrorState';
import { LoadingState } from '@/app/components/common/LoadingState';
import { StatCard } from '@/app/components/cards/StatCard';
import { useMonitoringSummary } from '@/hooks/useMonitoring';
import type { HealthStatus } from '@/models/monitoring';
import { formatDate } from '@/shared/helpers/format';

const HEALTH: Record<HealthStatus, { label: string; tone: string; dot: string }> = {
  healthy: { label: 'Healthy', tone: 'text-success', dot: 'bg-success' },
  degraded: { label: 'Degraded', tone: 'text-warning', dot: 'bg-warning' },
  unhealthy: { label: 'Unhealthy', tone: 'text-danger', dot: 'bg-danger' },
};

export default function Monitoring() {
  const { data, isLoading, isError, refetch } = useMonitoringSummary();

  if (isLoading) return <LoadingState message="loading workers" />;
  if (isError || !data) {
    return <ErrorState message="Worker telemetry unavailable." onRetry={() => refetch()} />;
  }

  const system = HEALTH[data.systemStatus];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="System status"
          value={system.label}
          variant={data.systemStatus === 'healthy' ? 'success' : data.systemStatus === 'degraded' ? 'warning' : 'danger'}
        />
        <StatCard title="Throughput" value={`${data.totalThroughput}/min`} variant="accent" />
        <StatCard
          title="Error count"
          value={data.totalErrors}
          variant={data.totalErrors > 10 ? 'danger' : 'default'}
        />
      </div>

      <div className="panel">
        <div className="panel-header">
          <h2 className="text-sm font-medium text-ink dark:text-ink-dark">Worker registry</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-line dark:border-line-dark bg-surface-inset/60 dark:bg-surface-inset-dark/40">
                {['Worker', 'Status', 'Last run', 'Errors', 'Throughput'].map((h) => (
                  <th key={h} className="text-left px-5 py-2.5 label-caps">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.workers.map((worker, i) => {
                const health = HEALTH[worker.status];
                return (
                  <tr
                    key={worker.name}
                    className={`border-b border-line/70 dark:border-line-dark/70 ${
                      i % 2 === 1 ? 'bg-surface-inset/30 dark:bg-surface-inset-dark/20' : ''
                    }`}
                  >
                    <td className="px-5 py-3 font-medium">{worker.name}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex items-center gap-2 text-[12px] ${health.tone}`}>
                        <span className={`w-1.5 h-1.5 ${health.dot}`} />
                        {health.label}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-ink-muted dark:text-ink-muted-dark font-mono text-[12px]">
                      {formatDate(worker.lastExecution)}
                    </td>
                    <td className="px-5 py-3 tabular-nums font-mono text-[12px]">
                      <span className={worker.errorCount > 0 ? 'text-danger' : 'text-ink-faint'}>
                        {worker.errorCount}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-ink-muted dark:text-ink-muted-dark font-mono text-[12px] tabular-nums">
                      {worker.eventThroughput}/min
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
