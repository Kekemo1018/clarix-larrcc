import { useState, useEffect } from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/reports', label: 'Reports' },
  { to: '/clients', label: 'Clients' },
  { to: '/settings', label: 'Settings' },
];

export default function Layout() {
  const [businessName, setBusinessName] = useState(
    localStorage.getItem('businessName') || 'My Business'
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  useEffect(() => {
    const handleUpdate = () => {
      setBusinessName(localStorage.getItem('businessName') || 'My Business');
    };
    window.addEventListener('settingsUpdated', handleUpdate);
    return () => window.removeEventListener('settingsUpdated', handleUpdate);
  }, []);

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-50">

      {/* SIDEBAR */}
      <aside
        className={`w-64 flex flex-col border-r border-zinc-800
          transition-transform duration-300 ease-in-out z-50
          fixed inset-y-0 left-0 lg:relative lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
        style={{ background: 'linear-gradient(180deg, #18181b 0%, #09090b 100%)' }}
      >
        {/* Emerald accent line at very top */}
        <div className="h-0.5 w-full bg-emerald-500 shrink-0" />

        {/* Branding + X close button */}
        <div className="px-6 py-6 border-b border-zinc-800 flex justify-between items-start">
          <div>
            <p className="text-emerald-500 text-xs font-semibold tracking-widest uppercase">Clarix</p>
            <h1 className="text-zinc-50 text-2xl font-black tracking-tighter mt-1 leading-tight">LARRCC</h1>
            <p className="text-zinc-500 text-xs mt-1">Revenue Command Center</p>
          </div>
          <button
            className="block lg:hidden p-1 rounded text-zinc-500 hover:text-zinc-50 transition-colors mt-1"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {navItems.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-l-2 border-emerald-500 pl-[calc(0.75rem-2px)] bg-emerald-500/10 text-emerald-400'
                    : 'text-zinc-400 hover:text-zinc-50 hover:bg-zinc-800'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Version tag */}
        <div className="px-6 py-4 border-t border-zinc-800">
          <p className="text-zinc-600 text-xs flex items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block mr-2" />
            v0.1.0 · Phase 1
          </p>
        </div>
      </aside>

      {/* OVERLAY — mobile only */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300
          ${sidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">

        {/* Header */}
        <header className="h-16 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between px-4 lg:px-6 shrink-0">
          <div className="flex items-center gap-3">
            <button
              className="block lg:hidden p-2 rounded-lg text-zinc-400 hover:text-zinc-50 hover:bg-zinc-800 transition-colors"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="text-sm text-zinc-400">{greeting}.</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-zinc-300 truncate max-w-[150px]">{businessName}</span>
            <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white text-sm font-semibold shrink-0">
              {businessName.charAt(0).toUpperCase() || 'M'}
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
