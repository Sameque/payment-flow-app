import type { DlqMessage } from '@/models/dlq';
import { USE_MOCK_DLQ } from '@/shared/constants/api';
import { apiClient } from './apiClient';
import { delay, MOCK_DLQ_MESSAGES, removeMockDlqMessage } from './mockData';

export const dlqApi = {
  async getMessages(): Promise<DlqMessage[]> {
    if (USE_MOCK_DLQ) {
      await delay();
      return [...MOCK_DLQ_MESSAGES];
    }
    const { data } = await apiClient.get<DlqMessage[]>('/dlq');
    return data;
  },

  async replayMessage(id: string): Promise<void> {
    if (USE_MOCK_DLQ) {
      await delay(600);
      removeMockDlqMessage(id);
      return;
    }
    await apiClient.post(`/dlq/${id}/replay`);
  },

  async deleteMessage(id: string): Promise<void> {
    if (USE_MOCK_DLQ) {
      await delay(400);
      removeMockDlqMessage(id);
      return;
    }
    await apiClient.delete(`/dlq/${id}`);
  },
};
