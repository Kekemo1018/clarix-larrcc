import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { clients } from '../data/mockClients';
import ClientRow from '../components/ClientRow';

const combinedRevenue = clients.reduce((sum, c) => sum + c.revenue, 0);
const activeCount = clients.filter((c) => c.status === 'Active').length;

export default function Clients() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filtered = clients.filter((c) => {
    const q = search.toLowerCase();
    return c.name.toLowerCase().includes(q) || c.industry.toLowerCase().includes(q);
  });

  const handleSelect = (id) => {
    navigate(`/clients/${id}`);
  };

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Clients</h1>
        <p className="text-sm text-gray-400 mt-1">Your 3 test businesses</p>
      </div>

      {/* Stats bar */}
      <div className="flex flex-wrap gap-3">
        <div className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-sm text-gray-300">
          <span className="text-white font-semibold">{clients.length}</span> Total Clients
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-sm text-gray-300">
          <span className="text-white font-semibold">{activeCount}</span> Active
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-sm text-gray-300">
          <span className="text-white font-semibold">${combinedRevenue.toLocaleString()}</span> Combined Revenue
        </div>
      </div>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search clients..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-sm bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-sm text-white placeholder:text-gray-600 outline-none focus:border-emerald-500 transition-colors"
      />

      {/* Clients table */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-800/50 text-xs uppercase tracking-wider text-gray-500">
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Contact</th>
              <th className="px-4 py-3 text-left">Revenue</th>
              <th className="px-4 py-3 text-left">Net Profit</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Last Activity</th>
              <th className="px-4 py-3 text-left"></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((client) => (
                <ClientRow key={client.id} client={client} onSelect={handleSelect} />
              ))
            ) : (
              <tr>
                <td colSpan={7} className="py-12 text-center text-gray-500 text-sm">
                  No clients match your search
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
