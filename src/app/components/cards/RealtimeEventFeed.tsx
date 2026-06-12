import { Link } from 'react-router-dom';
import type { RealtimeEvent } from '@/models/dashboard';
import { EVENT_TYPE_LABELS, type PaymentEventType } from '@/shared/constants/eventTypes';
import { formatDate, truncateId } from '@/shared/helpers/format';

interface RealtimeEventFeedProps {
  events: RealtimeEvent[];
  connected: boolean;
}

const EVENT_TONE: Record<string, string> = {
  PaymentCreated: 'text-info',
  FraudApproved: 'text-success',
  FraudRejected: 'text-danger',
  PaymentApproved: 'text-success',
  PaymentRejected: 'text-danger',
  NotificationSent: 'text-accent dark:text-accent-dark',
};

export function RealtimeEventFeed({ events, connected }: RealtimeEventFeedProps) {
  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <h2 className="text-sm font-medium text-ink dark:text-ink-dark">Event stream</h2>
          <p className="text-[11px] text-ink-faint dark:text-ink-faint-dark mt-0.5 font-mono">
            signalr · payment.hub
          </p>
        </div>
        <span className="flex items-center gap-2 text-[11px] font-mono text-ink-faint dark:text-ink-faint-dark">
          <span
            className={`w-1.5 h-1.5 ${connected ? 'bg-accent dark:bg-accent-dark' : 'bg-ink-faint'}`}
          />
          {connected ? 'CONNECTED' : 'OFFLINE'}
        </span>
      </div>

      <div className="max-h-[380px] overflow-y-auto font-mono text-[12px]">
        {events.length === 0 ? (
          <p className="px-5 py-10 text-ink-faint dark:text-ink-faint-dark text-center">
            No events received
          </p>
        ) : (
          <ul>
            {events.map((event) => (
              <li
                key={event.id}
                className="px-5 py-2.5 border-b border-line/60 dark:border-line-dark/60 hover:bg-surface-inset/50 dark:hover:bg-surface-inset-dark/30"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <div className="min-w-0">
                    <span className="text-ink-faint dark:text-ink-faint-dark mr-2">
                      {formatDate(event.timestamp)}
                    </span>
                    <span
                      className={`font-medium ${EVENT_TONE[event.eventType] ?? 'text-ink-muted dark:text-ink-muted-dark'}`}
                    >
                      {EVENT_TYPE_LABELS[event.eventType as PaymentEventType] ?? event.eventType}
                    </span>
                  </div>
                </div>
                <p className="text-ink-muted dark:text-ink-muted-dark mt-1 truncate">{event.message}</p>
                <div className="flex gap-4 mt-1 text-[11px] text-ink-faint dark:text-ink-faint-dark">
                  <Link
                    to={`/payments/${event.paymentId}`}
                    className="hover:text-accent dark:hover:text-accent-dark transition-colors"
                  >
                    pid:{truncateId(event.paymentId)}
                  </Link>
                  <span>cid:{truncateId(event.correlationId)}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
