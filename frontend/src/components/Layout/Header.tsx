import React from 'react';
import Logo from '../../assets/logo.png';

export const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-orange-500 to-yellow-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Left section: Logo + Title */}
          <div className="flex items-center space-x-3">
            {/* Logo placeholder */}
            <img
              src={Logo}
              alt="Logo"
              className="h-8 w-8"
            />
            <h1 className="text-2xl font-bold text-white">Nokus CRM</h1>
          </div>

          {/* Center section: Search bar */}
          <div className="flex-1 mx-6 hidden md:block">
            <input
              type="text"
              placeholder="Search..."
              className="w-full px-4 py-2 rounded-md bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>

          {/* Right section: Navigation */}
          <nav className="flex space-x-4">
            <a href="/dashboard" className="text-white hover:text-orange-100 px-3 py-2 rounded-md text-sm font-medium">
              Dashboard
            </a>
            <a href="/customers" className="text-white hover:text-orange-100 px-3 py-2 rounded-md text-sm font-medium">
              Customers
            </a>
            <a href="/events" className="text-white hover:text-orange-100 px-3 py-2 rounded-md text-sm font-medium">
              Events
            </a>
            <a href="/payments" className="text-white hover:text-orange-100 px-3 py-2 rounded-md text-sm font-medium">
              Payments
            </a>
            <a href="/calendar" className="text-white hover:text-orange-100 px-3 py-2 rounded-md text-sm font-medium">
              Calendar
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};