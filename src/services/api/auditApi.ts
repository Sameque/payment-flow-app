import type { AuditEvent, AuditFilter } from '@/models/audit';
import type { PaginatedResponse } from '@/shared/types/api';
import { DEFAULT_PAGE_SIZE, USE_MOCK_DATA } from '@/shared/constants/api';
import { apiClient } from './apiClient';
import { mapBackendPaginatedAudit, toBackendEventType } from './mappers/backendMappers';
import type { BackendAuditEvent, BackendPaginatedResponse } from './types/backend';
import { delay, filterMockAudit } from './mockData';

export const auditApi = {
  async getAuditEvents(filters: AuditFilter = {}): Promise<PaginatedResponse<AuditEvent>> {
    const page = filters.page ?? 1;
    const pageSize = filters.pageSize ?? DEFAULT_PAGE_SIZE;

    if (USE_MOCK_DATA) {
      await delay();
      return filterMockAudit({
        page,
        pageSize,
        correlationId: filters.correlationId,
        eventType: filters.eventType,
        dateFrom: filters.dateFrom,
        dateTo: filters.dateTo,
      });
    }

    const { data } = await apiClient.get<BackendPaginatedResponse<BackendAuditEvent>>('/audit', {
      params: {
        page,
        pageSize,
        correlationId: filters.correlationId || undefined,
        eventType: filters.eventType ? toBackendEventType(filters.eventType) : undefined,
        dateFrom: filters.dateFrom || undefined,
        dateTo: filters.dateTo || undefined,
      },
    });

    return mapBackendPaginatedAudit(data);
  },
};
