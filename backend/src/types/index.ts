import { Employee } from '../db/schema.js';

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  pagination?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface EmployeeQueryOptions {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: 'name' | 'department' | 'startDate' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

export type CreateEmployeeDTO = Omit<
  Employee,
  'id' | 'employeeId' | 'createdAt' | 'updatedAt'
> & {
  employeeId?: string;
};

export type UpdateEmployeeDTO = Partial<CreateEmployeeDTO>;
