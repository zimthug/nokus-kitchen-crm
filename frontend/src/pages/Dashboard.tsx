import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../components/UI/Card';
import { Button } from '../components/UI/Button';

export const Dashboard: React.FC = () => {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome to Nokus Kitchen CRM</h1>
        <p className="text-gray-600">Manage your customers and grow your business</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <Card className="text-center p-8">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">👥</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Customers</h3>
          <p className="text-gray-600 mb-4">Manage your customer relationships</p>
          <Link to="/customers">
            <Button variant="primary" className="w-full">
              View Customers
            </Button>
          </Link>
        </Card>

        <Card className="text-center p-8">
          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📊</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Analytics</h3>
          <p className="text-gray-600 mb-4">View business insights and reports</p>
          <Button variant="outline" className="w-full" disabled>
            Coming Soon
          </Button>
        </Card>

        <Card className="text-center p-8">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🎯</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Campaigns</h3>
          <p className="text-gray-600 mb-4">Create marketing campaigns</p>
          <Button variant="outline" className="w-full" disabled>
            Coming Soon
          </Button>
        </Card>
      </div>

      <Card>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Link to="/customers/new">
            <Button variant="primary">Add New Customer</Button>
          </Link>
          <Link to="/customers">
            <Button variant="outline">View All Customers</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
};