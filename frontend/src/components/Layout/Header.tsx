import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-orange-500 to-yellow-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-white">Nokus Kitchen CRM</h1>
            </div>
          </div>
          <nav className="flex space-x-4">
            <a href="/dashboard" className="text-white hover:text-orange-100 px-3 py-2 rounded-md text-sm font-medium">
              Dashboard
            </a>
            <a href="/customers" className="text-white hover:text-orange-100 px-3 py-2 rounded-md text-sm font-medium">
              Customers
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};