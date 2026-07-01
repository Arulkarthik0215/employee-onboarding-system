'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Users,
  UserPlus,
  ShieldCheck,
  Building,
  RefreshCw,
  Sparkles,
  Award,
  Layers,
} from 'lucide-react';
import { Employee, PaginationMeta } from '../types/employee';
import { ValidatedEmployeeFormData } from '../lib/validation';
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from '../services/api';
import EmployeeForm from '../components/EmployeeForm';
import EmployeeSearch from '../components/EmployeeSearch';
import EmployeeTable from '../components/EmployeeTable';
import Pagination from '../components/Pagination';
import Modal from '../components/ui/Modal';
import ToastContainer, { ToastMessage, ToastType } from '../components/ui/Toast';

export default function Home() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [deletingEmployee, setDeletingEmployee] = useState<Employee | null>(null);
  const [isDeleteLoading, setIsDeleteLoading] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Query & Pagination State
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortBy, setSortBy] = useState<'name' | 'department' | 'startDate' | 'createdAt'>('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState<number>(1);
  const [paginationMeta, setPaginationMeta] = useState<PaginationMeta>({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  // Helper to add toast messages
  const addToast = useCallback((type: ToastType, message: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, type, message }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Fetch employees from Express API
  const fetchEmployeesData = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await getEmployees({
        page,
        limit: 10,
        search: searchTerm,
        sortBy,
        sortOrder,
      });

      if (res.success && res.data) {
        setEmployees(res.data);
        if (res.pagination) {
          setPaginationMeta(res.pagination);
        }
      }
    } catch (error: any) {
      addToast('error', error.message || 'Failed to fetch employee list from server');
    } finally {
      setIsLoading(false);
    }
  }, [page, searchTerm, sortBy, sortOrder, addToast]);

  useEffect(() => {
    fetchEmployeesData();
  }, [fetchEmployeesData]);

  // Handle Form Submission (Create or Update)
  const handleFormSubmit = async (data: ValidatedEmployeeFormData, isEdit: boolean) => {
    try {
      if (isEdit && editingEmployee) {
        const res = await updateEmployee(editingEmployee.id, data as any);
        if (res.success) {
          addToast('success', `Successfully updated record for ${data.firstName} ${data.lastName}`);
          setEditingEmployee(null);
          await fetchEmployeesData();
        }
      } else {
        const res = await createEmployee(data as any);
        if (res.success) {
          addToast('success', `Successfully onboarded new employee: ${data.firstName} ${data.lastName}`);
          await fetchEmployeesData();
        }
      }
    } catch (error: any) {
      addToast('error', error.message || 'Error saving employee data');
      throw error; // Re-throw to keep form submitting state if needed
    }
  };

  // Handle Delete Confirmation
  const handleDeleteConfirm = async () => {
    if (!deletingEmployee) return;
    setIsDeleteLoading(true);
    try {
      const res = await deleteEmployee(deletingEmployee.id);
      if (res.success) {
        addToast('success', `Deleted employee record for ${deletingEmployee.firstName} ${deletingEmployee.lastName}`);
        setDeletingEmployee(null);
        await fetchEmployeesData();
      }
    } catch (error: any) {
      addToast('error', error.message || 'Failed to delete employee record');
    } finally {
      setIsDeleteLoading(false);
    }
  };

  // Handle Table Column Sorting
  const handleSortChange = (column: 'name' | 'department' | 'startDate') => {
    if (sortBy === column) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(column);
      setSortOrder('asc');
    }
    setPage(1); // Reset to page 1 on sort change
  };

  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setPage(1); // Reset to page 1 on search
  };

  const handleScrollToForm = () => {
    setEditingEmployee(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] pb-20">
      {/* Toast Notification Container */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={Boolean(deletingEmployee)}
        onClose={() => setDeletingEmployee(null)}
        onConfirm={handleDeleteConfirm}
        isLoading={isDeleteLoading}
        title="Confirm Record Deletion"
        description={`Are you sure you want to permanently delete the onboarding record for ${deletingEmployee?.firstName} ${deletingEmployee?.lastName} (${deletingEmployee?.employeeId || 'ID'})? This action cannot be undone.`}
        confirmText="Delete Record"
        cancelText="Cancel"
        variant="danger"
      />

      {/* Top Navigation / Branding Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/25">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
                <span>Enterprise Onboarding Portal</span>
              </h1>
              <p className="text-xs text-gray-500 hidden sm:block">
                Streamlined HR team management & employee registration suite
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={fetchEmployeesData}
              className="p-2.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition border border-gray-200/60 shadow-sm"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-blue-600' : ''}`} />
            </button>
            <button
              onClick={handleScrollToForm}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs sm:text-sm shadow-md hover:bg-blue-700 hover:shadow-lg transition active:scale-95"
            >
              <UserPlus className="w-4 h-4" />
              <span className="hidden sm:inline">New Onboarding</span>
              <span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* Statistics Banner */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4 transition hover:shadow-md">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Onboarded</p>
              <h3 className="text-2xl font-extrabold text-gray-900 mt-0.5">{paginationMeta.total}</h3>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4 transition hover:shadow-md">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active Employees</p>
              <h3 className="text-2xl font-extrabold text-gray-900 mt-0.5">
                {employees.filter((e) => e.joiningStatus === 'Active').length || paginationMeta.total}
              </h3>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4 transition hover:shadow-md">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Departments</p>
              <h3 className="text-2xl font-extrabold text-gray-900 mt-0.5">
                {new Set(employees.map((e) => e.department)).size || 7}
              </h3>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center gap-4 transition hover:shadow-md">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Hybrid / Remote</p>
              <h3 className="text-2xl font-extrabold text-gray-900 mt-0.5">
                {employees.filter((e) => e.workLocation === 'Hybrid' || e.workLocation === 'Remote').length || 0}
              </h3>
            </div>
          </div>
        </section>

        {/* Section: Employee Form (Create / Edit) */}
        <section id="onboarding-form" className="scroll-mt-24">
          <EmployeeForm
            onSubmitSuccess={handleFormSubmit}
            editingEmployee={editingEmployee}
            onCancelEdit={() => setEditingEmployee(null)}
          />
        </section>

        {/* Section: Employee Directory & Table */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
                <Layers className="w-6 h-6 text-blue-600" />
                <span>Employee Directory & Records</span>
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">
                Manage all registered team members, filter by department, sort by start dates, or modify records.
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <EmployeeSearch onSearchChange={handleSearchChange} initialValue={searchTerm} />

          {/* Data Table */}
          <div className="shadow-xl rounded-2xl border border-gray-100 bg-white">
            <EmployeeTable
              employees={employees}
              isLoading={isLoading}
              onEdit={(emp) => {
                setEditingEmployee(emp);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onDeleteRequest={(emp) => setDeletingEmployee(emp)}
              sortBy={sortBy}
              sortOrder={sortOrder}
              onSortChange={handleSortChange}
              onAddNew={handleScrollToForm}
            />

            {/* Pagination Controls */}
            <Pagination meta={paginationMeta} onPageChange={(newPage) => setPage(newPage)} />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 text-center text-xs text-gray-400 border-t border-gray-200/60 mt-16">
        <p>© {new Date().getFullYear()} Enterprise HR Management Suite. Built with Next.js 15, Tailwind CSS, and Express + Drizzle ORM.</p>
      </footer>
    </div>
  );
}
