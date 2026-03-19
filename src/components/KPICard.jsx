export default function KPICard({ label, value, prefix, suffix, trend, trendPercent, description }) {
  const isUp = trend === 'up';

  return (
    <div className="bg-zinc-900 border border-zinc-800 border-l-2 border-l-emerald-500/40 rounded-2xl p-6 hover:bg-zinc-800/50 hover:border-zinc-700 transition-all duration-200">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 mb-3">
        {label}
      </p>
      <p className="text-4xl font-bold tabular-nums tracking-tight text-zinc-50 mb-3">
        {prefix}{value.toLocaleString()}{suffix}
      </p>
      <div className="flex items-center gap-2">
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${
          isUp ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
        }`}>
          {isUp ? '▲' : '▼'} {trendPercent}%
        </span>
        <span className="text-xs text-zinc-600 ml-2">{description}</span>
      </div>
    </div>
  );
}
