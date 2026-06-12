export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5085';
export const SIGNALR_HUB_URL = import.meta.env.VITE_SIGNALR_HUB_URL ?? 'http://localhost:5085/hubs/payments';
export const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK === 'true';
export const USE_MOCK_DLQ = import.meta.env.VITE_USE_MOCK_DLQ === 'true' || USE_MOCK_DATA;
export const USE_MOCK_MONITORING = import.meta.env.VITE_USE_MOCK_MONITORING === 'true' || USE_MOCK_DATA;
export const USE_MOCK_SIGNALR = import.meta.env.VITE_USE_MOCK_SIGNALR === 'true' || USE_MOCK_DATA;

export const DEFAULT_PAGE_SIZE = 10;
