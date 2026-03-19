import { useState } from 'react';

export default function Settings() {
  const [businessName, setBusinessName] = useState(
    localStorage.getItem('businessName') || ''
  );
  const [industry, setIndustry] = useState(
    localStorage.getItem('industry') || ''
  );
  const [currency, setCurrency] = useState(
    localStorage.getItem('currency') || 'USD'
  );
  const [timezone, setTimezone] = useState(
    localStorage.getItem('timezone') || 'America/Chicago'
  );
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    localStorage.setItem('businessName', businessName);
    localStorage.setItem('industry', industry);
    localStorage.setItem('currency', currency);
    localStorage.setItem('timezone', timezone);
    window.dispatchEvent(new Event('settingsUpdated'));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const fieldClass =
    'w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-emerald-500 focus:outline-none transition-colors';

  return (
    <div>
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-sm text-gray-400 mt-1">Configure your business profile.</p>
      </div>

      {/* Settings card */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mt-6 max-w-2xl">
        <p className="text-xs uppercase tracking-widest text-gray-500 mb-6">
          Business Profile
        </p>

        <div className="space-y-5">
          {/* Business Name */}
          <div>
            <label className="block text-sm text-gray-300 font-medium mb-1">
              Business Name
            </label>
            <input
              type="text"
              placeholder="e.g. Green Acre Produce Farm"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              className={fieldClass}
            />
          </div>

          {/* Industry */}
          <div>
            <label className="block text-sm text-gray-300 font-medium mb-1">
              Industry
            </label>
            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className={`${fieldClass} appearance-none`}
            >
              <option value="">Select your industry...</option>
              <option value="Produce Farm">Produce Farm</option>
              <option value="Hair Salon">Hair Salon</option>
              <option value="Construction">Construction</option>
              <option value="Restaurant">Restaurant</option>
              <option value="Retail">Retail</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Currency */}
          <div>
            <label className="block text-sm text-gray-300 font-medium mb-1">
              Currency
            </label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className={`${fieldClass} appearance-none`}
            >
              <option value="USD">USD — US Dollar ($)</option>
              <option value="EUR">EUR — Euro (€)</option>
              <option value="GBP">GBP — British Pound (£)</option>
              <option value="CAD">CAD — Canadian Dollar (C$)</option>
            </select>
          </div>

          {/* Timezone */}
          <div>
            <label className="block text-sm text-gray-300 font-medium mb-1">
              Timezone
            </label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className={`${fieldClass} appearance-none`}
            >
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Save button + success message */}
      <div className="flex items-center gap-4 mt-4">
        <button
          onClick={handleSave}
          className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors"
        >
          Save Settings
        </button>
        <span
          className={`text-sm text-emerald-400 font-medium transition-opacity duration-300 ${
            saved ? 'opacity-100' : 'opacity-0'
          }`}
        >
          ✓ Settings saved successfully
        </span>
      </div>
    </div>
  );
}
