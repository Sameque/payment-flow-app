import type { PaymentDetails, PaymentsFilter } from '@/models/payment';
import type { PaginatedResponse } from '@/shared/types/api';
import type { Payment } from '@/models/payment';
import { DEFAULT_PAGE_SIZE, USE_MOCK_DATA } from '@/shared/constants/api';
import { apiClient } from './apiClient';
import {
  mapBackendPaginatedPayments,
  mapBackendPaymentDetails,
  mapFrontendStatusFilter,
} from './mappers/backendMappers';
import type { BackendPaginatedResponse, BackendPaymentDetails, BackendPaymentListItem } from './types/backend';
import { delay, filterMockPayments, getMockPaymentDetails } from './mockData';

export const paymentsApi = {
  async getPayments(filters: PaymentsFilter = {}): Promise<PaginatedResponse<Payment>> {
    const page = filters.page ?? 1;
    const pageSize = filters.pageSize ?? DEFAULT_PAGE_SIZE;

    if (USE_MOCK_DATA) {
      await delay();
      return filterMockPayments({
        page,
        pageSize,
        search: filters.search,
        status: filters.status || undefined,
      });
    }

    const backendStatus = filters.status ? mapFrontendStatusFilter(filters.status) : undefined;

    const { data } = await apiClient.get<BackendPaginatedResponse<BackendPaymentListItem>>('/payments', {
      params: {
        page,
        pageSize,
        search: filters.search || undefined,
        status: backendStatus,
      },
    });

    return mapBackendPaginatedPayments(data);
  },

  async getPaymentById(id: string): Promise<PaymentDetails> {
    if (USE_MOCK_DATA) {
      await delay();
      const payment = getMockPaymentDetails(id);
      if (!payment) throw new Error('Payment not found');
      return payment;
    }

    const { data } = await apiClient.get<BackendPaymentDetails>(`/payments/${id}`);
    return mapBackendPaymentDetails(data);
  },
};
