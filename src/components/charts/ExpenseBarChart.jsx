import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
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

export default function ExpenseBarChart({ data, barTitle = 'Expenses by Category' }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
      <div>
        <p className="text-sm font-semibold text-zinc-100">{barTitle}</p>
        <p className="text-xs text-zinc-500 mt-0.5">Current month breakdown</p>
      </div>
      <div className="h-px bg-zinc-800 my-4" />
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis
            dataKey="category"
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
          <Bar
            dataKey="amount"
            fill="#10b981"
            radius={[4, 4, 0, 0]}
            name="Amount"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
