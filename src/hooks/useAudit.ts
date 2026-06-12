import { useQuery } from '@tanstack/react-query';
import type { AuditFilter } from '@/models/audit';
import { auditApi } from '@/services/api/auditApi';

export const auditKeys = {
  all: ['audit'] as const,
  list: (filters: AuditFilter) => [...auditKeys.all, 'list', filters] as const,
};

export function useAuditEvents(filters: AuditFilter = {}) {
  return useQuery({
    queryKey: auditKeys.list(filters),
    queryFn: () => auditApi.getAuditEvents(filters),
  });
}
