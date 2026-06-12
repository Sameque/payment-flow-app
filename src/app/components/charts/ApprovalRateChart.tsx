import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { ApprovalRatePoint } from '@/models/dashboard';

interface ApprovalRateChartProps {
  data: ApprovalRatePoint[];
}

const TOOLTIP_STYLE = {
  backgroundColor: '#161615',
  border: '1px solid #2a2a27',
  borderRadius: 0,
  fontSize: '11px',
  fontFamily: 'IBM Plex Mono, monospace',
};

export function ApprovalRateChart({ data }: ApprovalRateChartProps) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid stroke="#d8d6cf" strokeDasharray="2 4" vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 10, fill: '#8a8a84', fontFamily: 'IBM Plex Mono' }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 10, fill: '#8a8a84', fontFamily: 'IBM Plex Mono' }}
          domain={[70, 100]}
          tickFormatter={(v: number) => `${v}%`}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          formatter={(value) => [`${Number(value).toFixed(1)}%`, 'Rate']}
          contentStyle={TOOLTIP_STYLE}
          labelStyle={{ color: '#a1a19a' }}
        />
        <Bar dataKey="rate" fill="#166534" radius={0} name="Approval rate" maxBarSize={32} />
      </BarChart>
    </ResponsiveContainer>
  );
}
