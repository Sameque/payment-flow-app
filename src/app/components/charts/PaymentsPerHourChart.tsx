import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { PaymentsPerHourPoint } from '@/models/dashboard';

interface PaymentsPerHourChartProps {
  data: PaymentsPerHourPoint[];
}

const TOOLTIP_STYLE = {
  backgroundColor: '#161615',
  border: '1px solid #2a2a27',
  borderRadius: 0,
  fontSize: '11px',
  fontFamily: 'IBM Plex Mono, monospace',
};

export function PaymentsPerHourChart({ data }: PaymentsPerHourChartProps) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <defs>
          <linearGradient id="volGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0c6e62" stopOpacity={0.15} />
            <stop offset="100%" stopColor="#0c6e62" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#d8d6cf" strokeDasharray="2 4" vertical={false} />
        <XAxis
          dataKey="hour"
          tick={{ fontSize: 10, fill: '#8a8a84', fontFamily: 'IBM Plex Mono' }}
          axisLine={false}
          tickLine={false}
          interval={3}
        />
        <YAxis
          tick={{ fontSize: 10, fill: '#8a8a84', fontFamily: 'IBM Plex Mono' }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip contentStyle={TOOLTIP_STYLE} labelStyle={{ color: '#a1a19a' }} />
        <Area
          type="monotone"
          dataKey="count"
          stroke="#0c6e62"
          fill="url(#volGradient)"
          strokeWidth={1.5}
          name="Volume"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
