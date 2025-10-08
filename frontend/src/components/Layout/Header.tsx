import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../../assets/logo.png';
import { useCustomerSearch } from '../../hooks/useCustomerSearch';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const {
    searchQuery,
    setSearchQuery,
    searchResults,
    isSearching,
    searchError,
    clearSearch,
    hasSearchResults,
  } = useCustomerSearch();

  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        clearSearch();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [clearSearch]);

  const handleCustomerClick = (customerId: string) => {
    navigate(`/customers/${customerId}`);
    clearSearch();
  };

  const handleViewAllResults = () => {
    navigate(`/customers?search=${encodeURIComponent(searchQuery)}`);
    clearSearch();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && searchQuery.length >= 3) {
      handleViewAllResults();
    }
  };

  return (
    <header className="bg-gradient-to-r from-orange-500 to-yellow-500 shadow-lg relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Left section: Logo + Title */}
          <div className="flex items-center space-x-3">
            <img src={Logo} alt="Logo" className="h-8 w-8" />
            <h1 className="text-2xl font-bold text-white">Nokus CRM</h1>
          </div>

          {/* Center section: Search bar with dropdown */}
          <div className="flex-1 mx-6 hidden md:block" ref={searchRef}>
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                placeholder="Search customers by name, email, or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full px-4 py-2 rounded-md bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-300 placeholder-gray-500"
              />
              
              {/* Search icon and loading indicator */}
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                {isSearching ? (
                  <div className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                )}
              </div>

              {/* Search results dropdown */}
              {hasSearchResults && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-md shadow-lg mt-1 max-h-96 overflow-y-auto z-50">
                  <div className="p-2 border-b border-gray-100">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">
                        {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
                      </span>
                      <button
                        onClick={handleViewAllResults}
                        className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                      >
                        View all
                      </button>
                    </div>
                  </div>
                  
                  {searchResults.map((customer) => (
                    <div
                      key={customer.id}
                      onClick={() => handleCustomerClick(customer.id!)}
                      className="p-3 hover:bg-orange-50 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900">
                            {customer.first_name} {customer.last_name}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">{customer.email}</p>
                          {(customer.phone_no || customer.mobile_no) && (
                            <p className="text-sm text-gray-500 mt-1">
                              {customer.mobile_no || customer.phone_no}
                            </p>
                          )}
                        </div>
                        <span
                          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ml-2 flex-shrink-0 ${
                            customer.status === 'active'
                              ? 'bg-green-100 text-green-800'
                              : customer.status === 'prospect'
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {customer.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Search error */}
              {searchError && (
                <div className="absolute top-full left-0 right-0 bg-white border border-red-200 rounded-md shadow-lg mt-1 p-3 z-50">
                  <div className="flex items-center text-red-600">
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm">{searchError}</span>
                  </div>
                </div>
              )}

              {/* No results message */}
              {searchQuery.length >= 3 && !isSearching && !hasSearchResults && !searchError && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-md shadow-lg mt-1 p-4 z-50">
                  <p className="text-gray-500 text-center">No customers found</p>
                </div>
              )}
            </div>
          </div>

          {/* Right section: Navigation */}
          <nav className="flex space-x-4">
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