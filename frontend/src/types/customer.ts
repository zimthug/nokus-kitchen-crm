export type CustomerStatus = 'prospect' | 'active' | 'inactive' | 'closed';

export interface Customer {
  id?: string;
  first_name: string;
  last_name: string;
  email: string;
  phone_no: string;
  mobile_no: string;
  address: string;
  status: CustomerStatus;
  notes: string;
  created_at?: string;
  updated_at?: string;
  created_by?: string;
  updated_by?: string;
}

export interface CustomerFormData {
  first_name: string;
  last_name: string;
  email: string;
  phone_no: string;
  mobile_no: string;
  address: string;
  status: CustomerStatus;
  notes: string;
}
