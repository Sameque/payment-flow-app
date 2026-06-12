import type { MonitoringSummary } from '@/models/monitoring';
import { USE_MOCK_MONITORING } from '@/shared/constants/api';
import { apiClient } from './apiClient';
import { delay, MOCK_MONITORING } from './mockData';

export const monitoringApi = {
  async getSummary(): Promise<MonitoringSummary> {
    if (USE_MOCK_MONITORING) {
      await delay();
      return MOCK_MONITORING;
    }
    const { data } = await apiClient.get<MonitoringSummary>('/monitoring');
    return data;
  },
};
