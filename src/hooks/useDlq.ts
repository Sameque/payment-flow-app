import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { dlqApi } from '@/services/api/dlqApi';
import { dashboardKeys } from './useDashboard';

export const dlqKeys = {
  all: ['dlq'] as const,
  list: () => [...dlqKeys.all, 'list'] as const,
};

export function useDlqMessages() {
  return useQuery({
    queryKey: dlqKeys.list(),
    queryFn: () => dlqApi.getMessages(),
  });
}

export function useReplayDlqMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => dlqApi.replayMessage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: dlqKeys.all });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.summary() });
    },
  });
}

export function useDeleteDlqMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => dlqApi.deleteMessage(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: dlqKeys.all });
      queryClient.invalidateQueries({ queryKey: dashboardKeys.summary() });
    },
  });
}
