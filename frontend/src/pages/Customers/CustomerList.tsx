import React from 'react';
import { Link } from 'react-router-dom';
import { useCustomers } from '../../hooks/useCustomers';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';

export const CustomerList: React.FC = () => {
  const { customers, loading, error } = useCustomers();

  if (loading) return <div className="p-8 text-center">Loading customers...</div>;
  if (error) return <div className="p-8 text-center text-red-500">Error: {error}</div>;

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Customers</h1>
        <Link to="/customers/new">
          <Button variant="primary">New Customer</Button>
        </Link>
      </div>

      <Card>
        {customers.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">No customers found</p>
            <Link to="/customers/new">
              <Button variant="primary">Add Your First Customer</Button>
            </Link>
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
                {customers.map((customer) => (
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
                    <td className="py-3 px-4">
                      <Link to={`/customers/${customer.id}/edit`}>
                        <Button variant="outline" size="sm">
                          Edit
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