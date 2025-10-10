import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCustomers } from '../../hooks/useCustomers';
import type { CustomerFormData } from '../../types/customer';
import { Card } from '../../components/UI/Card';
import { Button } from '../../components/UI/Button';

export const CustomerForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { createCustomer, updateCustomer, getCustomer, loading } = useCustomers();
  
  const [formData, setFormData] = useState<CustomerFormData>({
    first_name: '',
    last_name: '',
    email: '',
    phone_no: '',
    mobile_no: '',
    address: '',
    status: 'prospect',
    notes: ''
  });
  const [isLoadingCustomer, setIsLoadingCustomer] = useState(false);

  const isEditMode = Boolean(id);

  // Load customer data when in edit mode
  useEffect(() => {
    const loadCustomer = async () => {
      if (!id) return;

      try {
        setIsLoadingCustomer(true);
        const customer = await getCustomer(id);
        setFormData({
          first_name: customer.first_name || '',
          last_name: customer.last_name || '',
          email: customer.email || '',
          phone_no: customer.phone_no || '',
          mobile_no: customer.mobile_no || '',
          address: customer.address || '',
          status: customer.status || 'prospect',
          notes: customer.notes || ''
        });
      } catch (error) {
        console.error('Failed to load customer:', error);
        navigate('/customers');
      } finally {
        setIsLoadingCustomer(false);
      }
    };

    loadCustomer();
  }, [id, getCustomer, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (isEditMode && id) {
        await updateCustomer(id, formData);
        navigate(`/customers/${id}`);
      } else {
        await createCustomer(formData);
        navigate('/customers');
      }
    } catch (error) {
      // Error is handled in the hook
    }
  };

  const getTitle = () => {
    if (isEditMode) {
      return `Edit Customer`;
    }
    return `Add New Customer`;
  };

  const getDescription = () => {
    if (isEditMode) {
      return `Update customer profile information`;
    }
    return `Create a new customer profile`;
  };

  const getSubmitButtonText = () => {
    if (loading) {
      return isEditMode ? 'Updating...' : 'Creating...';
    }
    return isEditMode ? 'Update Customer' : 'Create Customer';
  };

  if (isEditMode && isLoadingCustomer) {
    return (
      <div className="p-8">
        <div className="text-center">Loading customer data...</div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">{getTitle()}</h1>
        <p className="text-gray-600">{getDescription()}</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="first_name" className="block text-sm font-medium text-gray-700 mb-1">
                First Name *
              </label>
              <input
                type="text"
                id="first_name"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="last_name" className="block text-sm font-medium text-gray-700 mb-1">
                Last Name *
              </label>
              <input
                type="text"
                id="last_name"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="phone_no" className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone_no"
                name="phone_no"
                value={formData.phone_no}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="mobile_no" className="block text-sm font-medium text-gray-700 mb-1">
                Mobile Number
              </label>
              <input
                type="tel"
                id="mobile_no"
                name="mobile_no"
                value={formData.mobile_no}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                Status
              </label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="prospect">Prospect</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
              Address
            </label>
            <textarea
              id="address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-vertical"
            />
          </div>

          <div>
            <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea
              id="notes"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" variant="primary" disabled={loading}>
              {getSubmitButtonText()}
            </Button>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => {
                if (isEditMode && id) {
                  navigate(`/customers/${id}`);
                } else {
                  navigate('/customers');
                }
              }}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};