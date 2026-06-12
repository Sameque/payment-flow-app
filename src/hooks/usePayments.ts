import { useQuery } from '@tanstack/react-query';
import type { PaymentsFilter } from '@/models/payment';
import { paymentsApi } from '@/services/api/paymentsApi';

export const paymentKeys = {
  all: ['payments'] as const,
  list: (filters: PaymentsFilter) => [...paymentKeys.all, 'list', filters] as const,
  detail: (id: string) => [...paymentKeys.all, 'detail', id] as const,
};

export function usePayments(filters: PaymentsFilter = {}) {
  return useQuery({
    queryKey: paymentKeys.list(filters),
    queryFn: () => paymentsApi.getPayments(filters),
  });
}

export function usePaymentDetails(id: string) {
  return useQuery({
    queryKey: paymentKeys.detail(id),
    queryFn: () => paymentsApi.getPaymentById(id),
    enabled: Boolean(id),
  });
}
