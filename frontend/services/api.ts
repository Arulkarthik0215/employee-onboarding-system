import axios, { AxiosError } from 'axios';
import {
  Employee,
  EmployeeFormData,
  ApiResponse,
  EmployeeQueryParams,
} from '../types/employee';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Interceptor for logging and error formatting
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiResponse>) => {
    const customMessage =
      error.response?.data?.message ||
      error.message ||
      'An unexpected network or API error occurred.';
    return Promise.reject(new Error(customMessage));
  }
);

export const getEmployees = async (params: EmployeeQueryParams = {}): Promise<ApiResponse<Employee[]>> => {
  const response = await apiClient.get<ApiResponse<Employee[]>>('/employees', { params });
  return response.data;
};

export const getEmployee = async (id: string): Promise<ApiResponse<Employee>> => {
  const response = await apiClient.get<ApiResponse<Employee>>(`/employees/${id}`);
  return response.data;
};

export const createEmployee = async (data: EmployeeFormData): Promise<ApiResponse<Employee>> => {
  const response = await apiClient.post<ApiResponse<Employee>>('/employees', data);
  return response.data;
};

export const updateEmployee = async (
  id: string,
  data: Partial<EmployeeFormData>
): Promise<ApiResponse<Employee>> => {
  const response = await apiClient.put<ApiResponse<Employee>>(`/employees/${id}`, data);
  return response.data;
};

export const deleteEmployee = async (id: string): Promise<ApiResponse<{ id?: string }>> => {
  const response = await apiClient.delete<ApiResponse<{ id?: string }>>(`/employees/${id}`);
  return response.data;
};

export default apiClient;
