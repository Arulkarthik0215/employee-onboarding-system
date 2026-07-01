'use client';

import React from 'react';
import {
  Edit3,
  Trash2,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Mail,
  Phone,
  Calendar,
  Building2,
  Briefcase,
  UserCheck,
} from 'lucide-react';
import { Employee } from '../types/employee';
import EmptyState from './ui/EmptyState';
import { TableLoadingSkeleton } from './ui/LoadingSkeleton';

export interface EmployeeTableProps {
  employees: Employee[];
  isLoading: boolean;
  onEdit: (employee: Employee) => void;
  onDeleteRequest: (employee: Employee) => void;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  onSortChange: (column: 'name' | 'department' | 'startDate') => void;
  onAddNew?: () => void;
}

export const EmployeeTable: React.FC<EmployeeTableProps> = ({
  employees,
  isLoading,
  onEdit,
  onDeleteRequest,
  sortBy = 'createdAt',
  sortOrder = 'desc',
  onSortChange,
  onAddNew,
}) => {
  if (isLoading) {
    return <TableLoadingSkeleton rows={5} />;
  }

  if (!employees || employees.length === 0) {
    return (
      <EmptyState
        title="No Employees Found"
        description="We couldn't find any employee records matching your current filter criteria."
        actionText="Register Employee"
        onAction={onAddNew}
      />
    );
  }

  const renderSortIcon = (column: 'name' | 'department' | 'startDate') => {
    if (sortBy !== column) {
      return <ArrowUpDown className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 transition" />;
    }
    return sortOrder === 'asc' ? (
      <ArrowUp className="w-3.5 h-3.5 text-blue-600" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-blue-600" />
    );
  };

  const getDepartmentColor = (dept: string) => {
    const d = dept.toLowerCase();
    if (d.includes('eng') || d.includes('dev') || d.includes('tech')) return 'bg-blue-50 text-blue-700 border-blue-200';
    if (d.includes('prod') || d.includes('des')) return 'bg-purple-50 text-purple-700 border-purple-200';
    if (d.includes('hr') || d.includes('hum')) return 'bg-pink-50 text-pink-700 border-pink-200';
    if (d.includes('mark') || d.includes('grow')) return 'bg-amber-50 text-amber-700 border-amber-200';
    if (d.includes('sale') || d.includes('part')) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    if (d.includes('fin') || d.includes('leg')) return 'bg-indigo-50 text-indigo-700 border-indigo-200';
    return 'bg-gray-50 text-gray-700 border-gray-200';
  };

  return (
    <div className="w-full bg-white rounded-t-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/80 border-b border-gray-100 text-xs uppercase font-bold text-gray-600 tracking-wider">
              <th className="py-4 px-6">
                <button
                  type="button"
                  onClick={() => onSortChange('name')}
                  className="group inline-flex items-center gap-1.5 hover:text-blue-600 font-bold transition focus:outline-none"
                >
                  <span>Name & ID</span>
                  {renderSortIcon('name')}
                </button>
              </th>
              <th className="py-4 px-6">Email & Phone</th>
              <th className="py-4 px-6">
                <button
                  type="button"
                  onClick={() => onSortChange('department')}
                  className="group inline-flex items-center gap-1.5 hover:text-blue-600 font-bold transition focus:outline-none"
                >
                  <span>Department & Role</span>
                  {renderSortIcon('department')}
                </button>
              </th>
              <th className="py-4 px-6">
                <button
                  type="button"
                  onClick={() => onSortChange('startDate')}
                  className="group inline-flex items-center gap-1.5 hover:text-blue-600 font-bold transition focus:outline-none"
                >
                  <span>Start Date</span>
                  {renderSortIcon('startDate')}
                </button>
              </th>
              <th className="py-4 px-6 text-center">Status</th>
              <th className="py-4 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {employees.map((emp) => {
              const initials = `${emp.firstName?.[0] || ''}${emp.lastName?.[0] || ''}`.toUpperCase();
              return (
                <tr
                  key={emp.id}
                  className="hover:bg-blue-50/30 transition-colors group"
                >
                  {/* Name & ID */}
                  <td className="py-4 px-6 whitespace-nowrap">
                    <div className="flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 text-white font-bold flex items-center justify-center text-xs shadow-md flex-shrink-0">
                        {initials}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 group-hover:text-blue-600 transition">
                          {emp.firstName} {emp.lastName}
                        </div>
                        <div className="text-xs text-gray-400 font-mono flex items-center gap-1 mt-0.5">
                          <span>{emp.employeeId || 'EMP----'}</span>
                          {emp.workLocation && (
                            <span className="bg-gray-100 text-gray-600 px-1.5 py-0.2 rounded text-[10px]">
                              {emp.workLocation}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Email & Phone */}
                  <td className="py-4 px-6">
                    <div className="flex flex-col gap-1">
                      <a
                        href={`mailto:${emp.email}`}
                        className="inline-flex items-center gap-1.5 text-gray-700 hover:text-blue-600 transition text-xs font-medium"
                      >
                        <Mail className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                        <span className="truncate max-w-[200px]">{emp.email}</span>
                      </a>
                      <a
                        href={`tel:${emp.phoneNumber}`}
                        className="inline-flex items-center gap-1.5 text-gray-500 hover:text-blue-600 transition text-xs font-mono"
                      >
                        <Phone className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
                        <span>
                          {emp.phoneNumber.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3')}
                        </span>
                      </a>
                    </div>
                  </td>

                  {/* Department & Role */}
                  <td className="py-4 px-6 whitespace-nowrap">
                    <div className="flex flex-col gap-1.5 items-start">
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getDepartmentColor(
                          emp.department
                        )}`}
                      >
                        <Building2 className="w-3 h-3" />
                        <span>{emp.department}</span>
                      </span>
                      <span className="text-xs font-semibold text-gray-800 flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-gray-400" />
                        <span>{emp.jobTitle}</span>
                      </span>
                      {emp.salary ? (
                        <span className="inline-flex items-center gap-0.5 text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <span>₹</span>
                          <span>{Number(emp.salary).toLocaleString('en-IN')} / yr</span>
                        </span>
                      ) : null}
                    </div>
                  </td>

                  {/* Start Date */}
                  <td className="py-4 px-6 whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5 text-gray-700 text-xs font-medium">
                      <Calendar className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                      <span>{new Date(emp.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                    </div>
                    {emp.employmentType && (
                      <div className="text-[11px] text-gray-400 mt-0.5">
                        {emp.employmentType}
                      </div>
                    )}
                  </td>

                  {/* Status */}
                  <td className="py-4 px-6 whitespace-nowrap text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                        emp.joiningStatus === 'Active'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : emp.joiningStatus === 'Pending'
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-gray-100 text-gray-700 border border-gray-200'
                      }`}
                    >
                      <UserCheck className="w-3 h-3" />
                      <span>{emp.joiningStatus || 'Active'}</span>
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 whitespace-nowrap text-right">
                    <div className="inline-flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => onEdit(emp)}
                        className="p-2 rounded-xl text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition shadow-sm border border-transparent hover:border-blue-100"
                        title="Edit Employee"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRequest(emp)}
                        className="p-2 rounded-xl text-gray-600 hover:text-red-600 hover:bg-red-50 transition shadow-sm border border-transparent hover:border-red-100"
                        title="Delete Employee"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeTable;
