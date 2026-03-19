import { kpiData } from '../data/mockKPIs';
import { monthlyRevenue, expenseCategories } from '../data/mockCharts';
import { industryConfig } from '../data/industryConfig';
import KPICard from '../components/KPICard';
import RevenueLineChart from '../components/charts/RevenueLineChart';
import ExpenseBarChart from '../components/charts/ExpenseBarChart';

const today = new Date().toLocaleDateString('en-US', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

export default function Dashboard() {
  const industry = localStorage.getItem('industry') || '';
  const config = industryConfig[industry] || industryConfig['default'];

  const cards = config.kpis.map((kpiConfig) => {
    const mockData = kpiData.find((k) => k.id === kpiConfig.id);
    return {
      ...mockData,
      label: kpiConfig.label,
      description: kpiConfig.description,
    };
  });

  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Dashboard</h1>
        <p className="text-xs text-zinc-500 mt-1">{today}</p>
        {industry && (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mt-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            {industry}
          </span>
        )}
      </div>

      <div className="h-px bg-zinc-800" />

      {/* KPI Cards */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 mb-4">
          Key Performance Indicators
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {cards.map((kpi) => (
            <KPICard
              key={kpi.id}
              label={kpi.label}
              value={kpi.value}
              prefix={kpi.prefix}
              suffix={kpi.suffix}
              trend={kpi.trend}
              trendPercent={kpi.trendPercent}
              description={kpi.description}
            />
          ))}
        </div>
      </div>

      {/* Charts */}
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 mb-4">
          Performance Charts
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <RevenueLineChart
            data={monthlyRevenue}
            lineTitle={config.chartLabels.lineTitle}
            revenueLabel={config.chartLabels.revenue}
            expensesLabel={config.chartLabels.expenses}
          />
          <ExpenseBarChart
            data={expenseCategories}
            barTitle={config.chartLabels.barTitle}
          />
        </div>
      </div>
    </div>
  );
}
