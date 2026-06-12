import axios from 'axios';
import { API_BASE_URL } from '@/shared/constants/api';
import type { BackendErrorResponse } from '@/services/api/types/backend';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      const data = error.response?.data as BackendErrorResponse | undefined;
      const message = data?.message ?? error.message ?? 'An unexpected error occurred';
      return Promise.reject(new Error(message));
    }
    return Promise.reject(error instanceof Error ? error : new Error('An unexpected error occurred'));
  },
);
