import { StatCard } from '@/app/components/cards/StatCard';
import { RealtimeEventFeed } from '@/app/components/cards/RealtimeEventFeed';
import { ApprovalRateChart } from '@/app/components/charts/ApprovalRateChart';
import { PaymentsPerHourChart } from '@/app/components/charts/PaymentsPerHourChart';
import { ErrorState } from '@/app/components/common/ErrorState';
import { LoadingState } from '@/app/components/common/LoadingState';
import { Panel } from '@/app/components/common/Panel';
import { useApprovalRate, useDashboardSummary, usePaymentsPerHour } from '@/hooks/useDashboard';
import { useRealtimeEvents } from '@/hooks/useRealtimeEvents';

export default function Dashboard() {
  const summary = useDashboardSummary();
  const paymentsPerHour = usePaymentsPerHour();
  const approvalRate = useApprovalRate();
  const { events, connected } = useRealtimeEvents();

  const isLoading = summary.isLoading || paymentsPerHour.isLoading || approvalRate.isLoading;
  const hasError = summary.isError || paymentsPerHour.isError || approvalRate.isError;

  if (isLoading) return <LoadingState message="fetching metrics" />;
  if (hasError) {
    return (
      <ErrorState
        message="Dashboard metrics could not be retrieved."
        onRetry={() => {
          summary.refetch();
          paymentsPerHour.refetch();
          approvalRate.refetch();
        }}
      />
    );
  }

  const data = summary.data!;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total volume" value={data.totalPayments} variant="accent" />
        <StatCard title="Approved" value={data.approvedPayments} variant="success" />
        <StatCard title="Rejected" value={data.rejectedPayments} variant="danger" />
        <StatCard title="DLQ backlog" value={data.dlqMessages} variant="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Panel title="Hourly throughput" subtitle="Last 24 hours">
          <PaymentsPerHourChart data={paymentsPerHour.data!} />
        </Panel>
        <Panel title="Approval rate" subtitle="Rolling 7-day window">
          <ApprovalRateChart data={approvalRate.data!} />
        </Panel>
      </div>

      <RealtimeEventFeed events={events} connected={connected} />
    </div>
  );
}
