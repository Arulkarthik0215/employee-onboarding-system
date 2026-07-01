'use client';

import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Building2,
  Briefcase,
  Calendar,
  AlertCircle,
  IndianRupee,
  UserCheck,
  FileText,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { employeeFormSchema, ValidatedEmployeeFormData } from '../lib/validation';
import { Employee } from '../types/employee';
import Input from './ui/Input';
import Select from './ui/Select';
import Button from './ui/Button';

export interface EmployeeFormProps {
  onSubmitSuccess: (data: ValidatedEmployeeFormData, isEdit: boolean) => Promise<void>;
  editingEmployee?: Employee | null;
  onCancelEdit?: () => void;
  isLoading?: boolean;
}

const DEPARTMENT_OPTIONS = [
  { label: 'Engineering', value: 'Engineering' },
  { label: 'Product & Design', value: 'Product' },
  { label: 'Human Resources', value: 'HR' },
  { label: 'Marketing & Growth', value: 'Marketing' },
  { label: 'Sales & Partnerships', value: 'Sales' },
  { label: 'Finance & Legal', value: 'Finance' },
  { label: 'Operations & IT', value: 'Operations' },
];

const EMPLOYMENT_TYPE_OPTIONS = [
  { label: 'Full-time', value: 'Full-time' },
  { label: 'Part-time', value: 'Part-time' },
  { label: 'Internship', value: 'Intern' },
  { label: 'Contract / Consultant', value: 'Contract' },
];

const WORK_LOCATION_OPTIONS = [
  { label: 'Hybrid Office/Remote', value: 'Hybrid' },
  { label: 'Fully Remote', value: 'Remote' },
  { label: 'Onsite Office Only', value: 'Onsite' },
];

const JOINING_STATUS_OPTIONS = [
  { label: 'Active (Joined)', value: 'Active' },
  { label: 'Pending Onboarding', value: 'Pending' },
  { label: 'On Leave', value: 'On Leave' },
];

export const EmployeeForm: React.FC<EmployeeFormProps> = ({
  onSubmitSuccess,
  editingEmployee,
  onCancelEdit,
  isLoading = false,
}) => {
  const isEdit = Boolean(editingEmployee);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ValidatedEmployeeFormData>({
    resolver: zodResolver(employeeFormSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      streetAddress: '',
      city: '',
      state: '',
      zipCode: '',
      department: '',
      jobTitle: '',
      startDate: new Date().toISOString().split('T')[0],
      emergencyContact: '',
      employmentType: 'Full-time',
      workLocation: 'Hybrid',
      joiningStatus: 'Active',
      salary: undefined,
      managerName: '',
      notes: '',
    },
  });

  // Populate form when edit mode triggers
  useEffect(() => {
    if (editingEmployee) {
      setValue('firstName', editingEmployee.firstName);
      setValue('lastName', editingEmployee.lastName);
      setValue('email', editingEmployee.email);
      setValue('phoneNumber', editingEmployee.phoneNumber);
      setValue('streetAddress', editingEmployee.streetAddress);
      setValue('city', editingEmployee.city);
      setValue('state', editingEmployee.state);
      setValue('zipCode', editingEmployee.zipCode);
      setValue('department', editingEmployee.department);
      setValue('jobTitle', editingEmployee.jobTitle);
      setValue('startDate', editingEmployee.startDate.split('T')[0]);
      setValue('emergencyContact', editingEmployee.emergencyContact);
      setValue('employmentType', editingEmployee.employmentType || 'Full-time');
      setValue('workLocation', editingEmployee.workLocation || 'Hybrid');
      setValue('joiningStatus', editingEmployee.joiningStatus || 'Active');
      setValue('salary', editingEmployee.salary ? Number(editingEmployee.salary) : undefined);
      setValue('managerName', editingEmployee.managerName || '');
      setValue('notes', editingEmployee.notes || '');
    } else {
      reset({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        streetAddress: '',
        city: '',
        state: '',
        zipCode: '',
        department: '',
        jobTitle: '',
        startDate: new Date().toISOString().split('T')[0],
        emergencyContact: '',
        employmentType: 'Full-time',
        workLocation: 'Hybrid',
        joiningStatus: 'Active',
        salary: undefined,
        managerName: '',
        notes: '',
      });
    }
  }, [editingEmployee, setValue, reset]);

  const onFormSubmit = async (data: ValidatedEmployeeFormData) => {
    await onSubmitSuccess(data, isEdit);
    if (!isEdit) {
      reset();
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sm:p-10 transition-all">
      {/* Form Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-gray-100">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isEdit ? 'Record Modification' : 'New Employee Onboarding'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            {isEdit ? `Edit Employee: ${editingEmployee?.firstName} ${editingEmployee?.lastName}` : 'Employee Onboarding Form'}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {isEdit
              ? 'Update the employee details below. Changes will reflect across all HR departments immediately.'
              : 'Enter all required personal, location, and departmental information to register a new team member.'}
          </p>
        </div>

        {isEdit && (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onCancelEdit}
              leftIcon={<RotateCcw className="w-4 h-4" />}
              type="button"
            >
              Cancel Edit
            </Button>
          </div>
        )}
      </div>

      {/* Form Grid */}
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-8" noValidate>
        {/* Section 1: Personal Information */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
            <User className="w-4 h-4 text-blue-600" />
            <span>1. Personal & Contact Information</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <Input
              label="First Name"
              required
              placeholder="e.g., Sarah"
              leftIcon={<User className="w-4 h-4" />}
              error={errors.firstName?.message}
              {...register('firstName')}
            />

            <Input
              label="Last Name"
              required
              placeholder="e.g., Jenkins"
              leftIcon={<User className="w-4 h-4" />}
              error={errors.lastName?.message}
              {...register('lastName')}
            />

            <Input
              label="Email Address"
              type="email"
              required
              placeholder="sarah.jenkins@company.com"
              leftIcon={<Mail className="w-4 h-4" />}
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label="Phone Number (10 Digits)"
              required
              placeholder="4155552671"
              leftIcon={<Phone className="w-4 h-4" />}
              error={errors.phoneNumber?.message}
              {...register('phoneNumber')}
            />

            <Input
              label="Emergency Contact & Phone"
              required
              placeholder="Michael Jenkins (415-555-8899)"
              leftIcon={<AlertCircle className="w-4 h-4" />}
              error={errors.emergencyContact?.message}
              {...register('emergencyContact')}
            />
          </div>
        </div>

        {/* Section 2: Residential Address */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-blue-600" />
            <span>2. Residential Address</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="sm:col-span-2">
              <Input
                label="Street Address"
                required
                placeholder="742 Evergreen Terrace, Suite 100"
                leftIcon={<MapPin className="w-4 h-4" />}
                error={errors.streetAddress?.message}
                {...register('streetAddress')}
              />
            </div>

            <Input
              label="City"
              required
              placeholder="Springfield"
              error={errors.city?.message}
              {...register('city')}
            />

            <div className="grid grid-cols-2 gap-3">
              <Input
                label="State"
                required
                placeholder="CA"
                error={errors.state?.message}
                {...register('state')}
              />

              <Input
                label="Zip Code"
                required
                placeholder="94102"
                error={errors.zipCode?.message}
                {...register('zipCode')}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Department & Job Specifications */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-blue-600" />
            <span>3. Job Role & Onboarding Specifications</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <Select
              label="Department"
              required
              options={DEPARTMENT_OPTIONS}
              error={errors.department?.message}
              {...register('department')}
            />

            <Input
              label="Job Title"
              required
              placeholder="e.g., Senior Software Engineer"
              leftIcon={<Briefcase className="w-4 h-4" />}
              error={errors.jobTitle?.message}
              {...register('jobTitle')}
            />

            <Input
              label="Start Date"
              type="date"
              required
              leftIcon={<Calendar className="w-4 h-4" />}
              error={errors.startDate?.message}
              {...register('startDate')}
            />

            <Select
              label="Employment Type"
              options={EMPLOYMENT_TYPE_OPTIONS}
              error={errors.employmentType?.message}
              {...register('employmentType')}
            />

            <Select
              label="Work Location"
              options={WORK_LOCATION_OPTIONS}
              error={errors.workLocation?.message}
              {...register('workLocation')}
            />

            <Select
              label="Joining Status"
              options={JOINING_STATUS_OPTIONS}
              error={errors.joiningStatus?.message}
              {...register('joiningStatus')}
            />

            <Input
              label="Annual Salary (₹ INR)"
              type="number"
              placeholder="e.g., 1200000"
              leftIcon={<IndianRupee className="w-4 h-4" />}
              error={errors.salary?.message}
              {...register('salary')}
            />

            <Input
              label="Direct Manager Name"
              placeholder="e.g., David Vance"
              leftIcon={<UserCheck className="w-4 h-4" />}
              error={errors.managerName?.message}
              {...register('managerName')}
            />
          </div>
        </div>

        {/* Section 4: Additional HR Notes */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-600" />
            <span>4. Additional Notes (Optional)</span>
          </h3>

          <div className="w-full">
            <textarea
              rows={3}
              placeholder="Enter any special onboarding requirements, hardware requests, or notes for IT..."
              className="w-full rounded-xl bg-white text-gray-900 text-sm p-3.5 shadow-sm transition border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 placeholder:text-gray-400"
              {...register('notes')}
            />
          </div>
        </div>

        {/* Form Actions */}
        <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-end gap-3">
          {!isEdit && (
            <Button
              variant="secondary"
              type="button"
              onClick={() => reset()}
              disabled={isSubmitting || isLoading || !isDirty}
            >
              Reset Form
            </Button>
          )}

          <Button
            variant="primary"
            size="lg"
            type="submit"
            isLoading={isSubmitting || isLoading}
            className="w-full sm:w-auto min-w-[200px]"
          >
            {isEdit ? 'Save Changes' : 'Submit Employee'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
