import { useEffect, useState } from 'react';
import type { RealtimeEvent } from '@/models/dashboard';
import { connectPaymentHub } from '@/services/signalr/signalrClient';

const MAX_EVENTS = 50;

export function useRealtimeEvents() {
  const [events, setEvents] = useState<RealtimeEvent[]>([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    let cleanup: (() => void) | undefined;

    connectPaymentHub((event) => {
      setConnected(true);
      setEvents((prev) => [event, ...prev].slice(0, MAX_EVENTS));
    }).then((fn) => {
      cleanup = fn;
      setConnected(true);
    });

    return () => {
      cleanup?.();
      setConnected(false);
    };
  }, []);

  return { events, connected };
}
