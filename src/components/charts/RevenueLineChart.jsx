import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';

const tickFormatter = (value) =>
  value >= 1000 ? '$' + (value / 1000).toFixed(0) + 'k' : '$' + value;

const tooltipStyle = {
  contentStyle: {
    backgroundColor: '#18181b',
    border: '1px solid #3f3f46',
    borderRadius: '8px',
    color: '#fafafa',
  },
};

export default function RevenueLineChart({
  data,
  lineTitle = 'Revenue vs Expenses',
  revenueLabel = 'Revenue',
  expensesLabel = 'Expenses',
}) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
      <div>
        <p className="text-sm font-semibold text-zinc-100">{lineTitle}</p>
        <p className="text-xs text-zinc-500 mt-0.5">Last 9 months</p>
      </div>
      <div className="h-px bg-zinc-800 my-4" />
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis
            dataKey="month"
            tick={{ fill: '#a1a1aa', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={tickFormatter}
            tick={{ fill: '#a1a1aa', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            width={50}
          />
          <Tooltip {...tooltipStyle} />
          <Legend wrapperStyle={{ color: '#a1a1aa', fontSize: 12 }} />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ r: 4, fill: '#10b981' }}
            name={revenueLabel}
          />
          <Line
            type="monotone"
            dataKey="expenses"
            stroke="#52525b"
            strokeWidth={2}
            dot={{ r: 4, fill: '#52525b' }}
            name={expensesLabel}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
