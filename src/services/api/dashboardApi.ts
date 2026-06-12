import type { ApprovalRatePoint, DashboardSummary, PaymentsPerHourPoint } from '@/models/dashboard';
import { USE_MOCK_DATA } from '@/shared/constants/api';
import { apiClient } from './apiClient';
import {
  mapBackendApprovalRate,
  mapBackendDashboardSummary,
  mapBackendPaymentsPerHour,
} from './mappers/backendMappers';
import type {
  BackendApprovalRatePoint,
  BackendDashboardSummary,
  BackendPaymentsPerHourPoint,
} from './types/backend';
import {
  MOCK_APPROVAL_RATE,
  MOCK_DASHBOARD_SUMMARY,
  MOCK_PAYMENTS_PER_HOUR,
  delay,
} from './mockData';

export const dashboardApi = {
  async getSummary(): Promise<DashboardSummary> {
    if (USE_MOCK_DATA) {
      await delay();
      return MOCK_DASHBOARD_SUMMARY;
    }
    const { data } = await apiClient.get<BackendDashboardSummary>('/dashboard/summary');
    return mapBackendDashboardSummary(data);
  },

  async getPaymentsPerHour(): Promise<PaymentsPerHourPoint[]> {
    if (USE_MOCK_DATA) {
      await delay();
      return MOCK_PAYMENTS_PER_HOUR;
    }
    const { data } = await apiClient.get<BackendPaymentsPerHourPoint[]>('/dashboard/payments-per-hour');
    return mapBackendPaymentsPerHour(data);
  },

  async getApprovalRate(): Promise<ApprovalRatePoint[]> {
    if (USE_MOCK_DATA) {
      await delay();
      return MOCK_APPROVAL_RATE;
    }
    const { data } = await apiClient.get<BackendApprovalRatePoint[]>('/dashboard/approval-rate');
    return mapBackendApprovalRate(data);
  },
};
