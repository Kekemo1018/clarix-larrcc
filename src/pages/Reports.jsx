import { useState } from 'react';

const reportTypes = [
  {
    icon: '📊',
    title: 'P&L Summary',
    description: 'Revenue, expenses, and net profit for the selected period. The complete financial picture.',
    tag: 'Most Popular',
  },
  {
    icon: '📈',
    title: 'Revenue Trend',
    description: 'Month-by-month revenue breakdown with growth rates and projections.',
    tag: 'Forecasting',
  },
  {
    icon: '👥',
    title: 'Client Performance',
    description: 'Revenue and profitability ranked by client. See who drives your business.',
    tag: 'Client Intel',
  },
];

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-');
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function Reports() {
  const [startDate, setStartDate] = useState('2026-01-01');
  const [endDate, setEndDate] = useState('2026-03-19');
  const [appliedRange, setAppliedRange] = useState(null);
  const [selectedReport, setSelectedReport] = useState('P&L Summary');
  const [generated, setGenerated] = useState(false);
  const [generatedDetails, setGeneratedDetails] = useState(null);

  const handleApplyRange = () => {
    setAppliedRange({ start: startDate, end: endDate });
    setGenerated(false);
  };

  const handleGenerate = () => {
    setGenerated(true);
    setGeneratedDetails({
      report: selectedReport,
      start: appliedRange ? appliedRange.start : startDate,
      end: appliedRange ? appliedRange.end : endDate,
    });
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Reports</h1>
        <p className="text-sm text-gray-400 mt-1">
          Generate and review business performance reports.
        </p>
      </div>

      {/* Date range selector */}
      <div>
        <p className="text-xs uppercase tracking-widest text-gray-500 mb-3">
          Select Date Range
        </p>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <div className="flex flex-wrap gap-4 items-end">
            {/* Start date */}
            <div>
              <p className="text-xs text-gray-400 mb-1">From</p>
              <input
                type="date"
                value={startDate}
                onChange={(e) => { setStartDate(e.target.value); setGenerated(false); }}
                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 outline-none [color-scheme:dark]"
              />
            </div>

            {/* End date */}
            <div>
              <p className="text-xs text-gray-400 mb-1">To</p>
              <input
                type="date"
                value={endDate}
                onChange={(e) => { setEndDate(e.target.value); setGenerated(false); }}
                className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:border-emerald-500 outline-none [color-scheme:dark]"
              />
            </div>

            {/* Apply button */}
            <button
              onClick={handleApplyRange}
              className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors cursor-pointer"
            >
              Apply Range
            </button>
          </div>

          {/* Applied range display */}
          {appliedRange && (
            <p className="text-xs text-gray-500 mt-3">
              Showing data from{' '}
              <span className="text-gray-300">{formatDate(appliedRange.start)}</span>{' '}
              to{' '}
              <span className="text-gray-300">{formatDate(appliedRange.end)}</span>
            </p>
          )}
        </div>
      </div>

      {/* Report type cards */}
      <div>
        <p className="text-xs uppercase tracking-widest text-gray-500 mt-8 mb-4">
          Report Types
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reportTypes.map((r) => {
            const isSelected = selectedReport === r.title;
            return (
              <div
                key={r.title}
                onClick={() => { setSelectedReport(r.title); setGenerated(false); }}
                className={`rounded-2xl p-6 transition-colors cursor-pointer border ${
                  isSelected
                    ? 'bg-emerald-500/5 border-emerald-500'
                    : 'bg-gray-900 border-gray-800 hover:border-emerald-500/50'
                }`}
              >
                <p className="text-3xl mb-3">{r.icon}</p>
                <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full px-2 py-0.5 inline-block mb-2">
                  {r.tag}
                </span>
                <p className="text-base font-semibold text-white mb-2">{r.title}</p>
                <p className="text-sm text-gray-400 leading-relaxed">{r.description}</p>
              </div>
            );
          })}
        </div>

        {/* Generate button */}
        <button
          onClick={selectedReport ? handleGenerate : undefined}
          disabled={!selectedReport}
          className={`w-full mt-6 py-3 rounded-xl text-sm font-semibold transition-colors ${
            selectedReport
              ? 'bg-emerald-500 hover:bg-emerald-600 text-white cursor-pointer'
              : 'bg-gray-800 text-gray-500 cursor-not-allowed'
          }`}
        >
          Generate {selectedReport} Report →
        </button>
      </div>

      {/* Report placeholder output */}
      {generated && generatedDetails && (
        <div className="mt-6 bg-gray-900 border border-gray-800 rounded-2xl p-6">
          <p className="text-base font-semibold text-white">
            📄 {generatedDetails.report}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Generated for {formatDate(generatedDetails.start)} – {formatDate(generatedDetails.end)}
          </p>
          <div className="border-t border-gray-800 my-4" />
          <div className="border-2 border-dashed border-gray-700 rounded-xl p-8 text-center">
            <p className="text-gray-600 text-sm">
              🤖 AI-powered report generation coming in Phase 2 (Day 15)
            </p>
          </div>
          <div className="flex gap-3 mt-4 justify-center">
            <button className="bg-gray-800 hover:bg-gray-700 text-gray-400 text-xs px-4 py-2 rounded-lg transition-colors">
              📋 Copy to Clipboard
            </button>
            <button className="bg-gray-800 hover:bg-gray-700 text-gray-400 text-xs px-4 py-2 rounded-lg transition-colors">
              ⬇️ Download .txt
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
