import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCustomers } from '../../hooks/useCustomers';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';

export const CustomerList: React.FC = () => {
  const { customers, loading, error } = useCustomers();
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredCustomers, setFilteredCustomers] = useState(customers);

  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    if (searchQuery) {
      const filtered = customers.filter(customer =>
        `${customer.first_name} ${customer.last_name}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.phone_no?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.mobile_no?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredCustomers(filtered);
    } else {
      setFilteredCustomers(customers);
    }
  }, [customers, searchQuery]);

  const clearSearch = () => {
    setSearchParams({});
  };

  if (loading) return <div className="p-8 text-center">Loading customers...</div>;
  if (error) return <div className="p-8 text-center text-red-500">Error: {error}</div>;

  const displayCustomers = searchQuery ? filteredCustomers : customers;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Customers</h1>
          {searchQuery && (
            <div className="flex items-center mt-2">
              <span className="text-gray-600">
                Showing results for "{searchQuery}" - {filteredCustomers.length} found
              </span>
              <button
                onClick={clearSearch}
                className="ml-3 text-sm text-orange-600 hover:text-orange-700 font-medium"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
        <Link to="/customers/new">
          <Button variant="primary">Add New Customer</Button>
        </Link>
      </div>

      <Card>
        {displayCustomers.length === 0 ? (
          <div className="text-center py-8">
            {searchQuery ? (
              <>
                <p className="text-gray-500 mb-4">No customers found for "{searchQuery}"</p>
                <div className="space-x-3">
                  <Button variant="primary" onClick={clearSearch}>
                    Clear Search
                  </Button>
                  <Link to="/customers/new">
                    <Button variant="outline">Add New Customer</Button>
                  </Link>
                </div>
              </>
            ) : (
              <>
                <p className="text-gray-500 mb-4">No customers found</p>
                <Link to="/customers/new">
                  <Button variant="primary">Add Your First Customer</Button>
                </Link>
              </>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-orange-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Email</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Phone</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayCustomers.map((customer) => (
                  <tr key={customer.id} className="border-b border-orange-100 hover:bg-orange-50">
                    <td className="py-3 px-4">
                      {customer.first_name} {customer.last_name}
                    </td>
                    <td className="py-3 px-4">{customer.email}</td>
                    <td className="py-3 px-4">{customer.mobile_no || customer.phone_no}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          customer.status === 'active'
                            ? 'bg-green-100 text-green-800'
                            : customer.status === 'prospect'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {customer.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <Link to={`/customers/${customer.id}`}>
                        <Button variant="outline" size="sm">
                          View
                        </Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
};