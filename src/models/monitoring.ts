export type HealthStatus = 'healthy' | 'degraded' | 'unhealthy';

export interface WorkerStatus {
  name: string;
  status: HealthStatus;
  lastExecution: string;
  errorCount: number;
  eventThroughput: number;
}

export interface MonitoringSummary {
  systemStatus: HealthStatus;
  workers: WorkerStatus[];
  totalThroughput: number;
  totalErrors: number;
}
