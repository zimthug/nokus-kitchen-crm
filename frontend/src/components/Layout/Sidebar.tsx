import React from 'react';

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-orange-50 border-r border-orange-200 min-h-screen">
      <nav className="mt-8">
        <ul className="space-y-2">
          <li>
            <a
              href="/dashboard"
              className="flex items-center px-6 py-3 text-orange-700 hover:bg-orange-100 hover:text-orange-900 transition-colors"
            >
              <span className="ml-3 font-medium">Dashboard</span>
            </a>
          </li>
          <li>
            <a
              href="/customers"
              className="flex items-center px-6 py-3 text-orange-700 hover:bg-orange-100 hover:text-orange-900 transition-colors"
            >
              <span className="ml-3 font-medium">Customers</span>
            </a>
          </li>
        </ul>
      </nav>
    </aside>
  );
};