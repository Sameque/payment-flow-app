import * as signalR from '@microsoft/signalr';
import type { RealtimeEvent } from '@/models/dashboard';
import { SIGNALR_HUB_URL, USE_MOCK_SIGNALR } from '@/shared/constants/api';

export type RealtimeEventHandler = (event: RealtimeEvent) => void;

let connection: signalR.HubConnection | null = null;

export function getSignalRConnection(): signalR.HubConnection {
  if (!connection) {
    connection = new signalR.HubConnectionBuilder()
      .withUrl(SIGNALR_HUB_URL)
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Warning)
      .build();
  }
  return connection;
}

export async function connectPaymentHub(onEvent: RealtimeEventHandler): Promise<() => void> {
  if (USE_MOCK_SIGNALR) {
    return startMockEventEmitter(onEvent);
  }

  const hub = getSignalRConnection();
  hub.on('PaymentEvent', onEvent);

  if (hub.state === signalR.HubConnectionState.Disconnected) {
    await hub.start();
  }

  return () => {
    hub.off('PaymentEvent', onEvent);
  };
}

function startMockEventEmitter(onEvent: RealtimeEventHandler): () => void {
  const eventTypes = [
    'PaymentCreated',
    'FraudApproved',
    'FraudRejected',
    'PaymentApproved',
    'PaymentRejected',
  ];

  const messages: Record<string, string> = {
    PaymentCreated: 'New payment submitted for processing',
    FraudApproved: 'Fraud check passed successfully',
    FraudRejected: 'Payment blocked by fraud detection',
    PaymentApproved: 'Payment approved by processor',
    PaymentRejected: 'Payment rejected by processor',
  };

  const interval = setInterval(() => {
    const eventType = eventTypes[Math.floor(Math.random() * eventTypes.length)];
    const paymentId = `pay-${String(Math.floor(Math.random() * 999)).padStart(3, '0')}`;

    onEvent({
      id: `rt-${Date.now()}`,
      eventType,
      paymentId,
      correlationId: `corr-${Math.random().toString(36).slice(2, 10)}`,
      timestamp: new Date().toISOString(),
      message: messages[eventType],
    });
  }, 5000);

  return () => clearInterval(interval);
}
