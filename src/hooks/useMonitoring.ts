import { useQuery } from '@tanstack/react-query';
import { monitoringApi } from '@/services/api/monitoringApi';

export const monitoringKeys = {
  all: ['monitoring'] as const,
  summary: () => [...monitoringKeys.all, 'summary'] as const,
};

export function useMonitoringSummary() {
  return useQuery({
    queryKey: monitoringKeys.summary(),
    queryFn: () => monitoringApi.getSummary(),
    refetchInterval: 30000,
  });
}
