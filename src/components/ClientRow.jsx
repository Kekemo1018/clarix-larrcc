export default function ClientRow({ client, onSelect }) {
  const [year, month, day] = client.lastActivity.split('-');
  const formattedDate = new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const isActive = client.status === 'Active';

  return (
    <tr className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
      {/* Name + Industry */}
      <td className="px-4 py-4">
        <p className="text-sm font-medium text-white">{client.name}</p>
        <p className="text-xs text-gray-500 mt-0.5">{client.industry}</p>
      </td>

      {/* Contact */}
      <td className="px-4 py-4 text-sm text-gray-300">{client.contact}</td>

      {/* Revenue */}
      <td className="px-4 py-4 text-sm text-white">
        ${client.revenue.toLocaleString()}
      </td>

      {/* Net Profit */}
      <td className={`px-4 py-4 text-sm font-medium ${client.netProfit >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
        ${client.netProfit.toLocaleString()}
      </td>

      {/* Status */}
      <td className="px-4 py-4">
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
          isActive
            ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
            : 'bg-gray-500/10 text-gray-400 border-gray-500/20'
        }`}>
          {client.status}
        </span>
      </td>

      {/* Last Activity */}
      <td className="px-4 py-4 text-sm text-gray-400">{formattedDate}</td>

      {/* Arrow button */}
      <td className="px-4 py-4">
        <button
          onClick={() => onSelect(client.id)}
          className="text-gray-500 hover:text-emerald-400 transition-colors text-base"
        >
          →
        </button>
      </td>
    </tr>
  );
}
