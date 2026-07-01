export interface Employee {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  department: string;
  jobTitle: string;
  startDate: string;
  emergencyContact: string;
  // Optional HR Enhancements
  dateOfBirth?: string | null;
  gender?: string | null;
  maritalStatus?: string | null;
  employmentType: string;
  workLocation: string;
  joiningStatus: string;
  salary?: number | null;
  managerName?: string | null;
  notes?: string | null;
  profilePhoto?: string | null;
  createdBy?: string | null;
  updatedBy?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeFormData {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  department: string;
  jobTitle: string;
  startDate: string;
  emergencyContact: string;
  // Optional HR Enhancements
  dateOfBirth?: string;
  gender?: string;
  maritalStatus?: string;
  employmentType: string;
  workLocation: string;
  joiningStatus: string;
  salary?: number;
  managerName?: string;
  notes?: string;
  profilePhoto?: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  pagination?: PaginationMeta;
}

export interface EmployeeQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: 'name' | 'department' | 'startDate' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}
