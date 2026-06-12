import { useQuery } from '@tanstack/react-query';
import { dashboardApi } from '@/services/api/dashboardApi';

export const dashboardKeys = {
  all: ['dashboard'] as const,
  summary: () => [...dashboardKeys.all, 'summary'] as const,
  paymentsPerHour: () => [...dashboardKeys.all, 'payments-per-hour'] as const,
  approvalRate: () => [...dashboardKeys.all, 'approval-rate'] as const,
};

export function useDashboardSummary() {
  return useQuery({
    queryKey: dashboardKeys.summary(),
    queryFn: () => dashboardApi.getSummary(),
  });
}

export function usePaymentsPerHour() {
  return useQuery({
    queryKey: dashboardKeys.paymentsPerHour(),
    queryFn: () => dashboardApi.getPaymentsPerHour(),
  });
}

export function useApprovalRate() {
  return useQuery({
    queryKey: dashboardKeys.approvalRate(),
    queryFn: () => dashboardApi.getApprovalRate(),
  });
}
