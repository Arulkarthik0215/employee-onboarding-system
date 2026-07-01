import { z } from 'zod';

export const employeeFormSchema = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name cannot exceed 50 characters')
    .trim(),
  lastName: z
    .string()
    .min(1, 'Last name is required')
    .max(50, 'Last name cannot exceed 50 characters')
    .trim(),
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Please enter a valid email address')
    .max(255, 'Email cannot exceed 255 characters')
    .toLowerCase()
    .trim(),
  phoneNumber: z
    .string()
    .min(1, 'Phone number is required')
    .regex(/^\d{10}$/, 'Phone number must be exactly 10 digits (e.g., 4155552671)')
    .trim(),
  streetAddress: z
    .string()
    .min(5, 'Street address must be at least 5 characters')
    .max(255, 'Street address cannot exceed 255 characters')
    .trim(),
  city: z
    .string()
    .min(2, 'City must be at least 2 characters')
    .max(100, 'City cannot exceed 100 characters')
    .trim(),
  state: z
    .string()
    .min(2, 'State must be at least 2 characters')
    .max(50, 'State cannot exceed 50 characters')
    .trim(),
  zipCode: z
    .string()
    .min(1, 'Zip code is required')
    .regex(/^\d{5,6}$/, 'Zip code must be 5 or 6 digits')
    .trim(),
  department: z
    .string()
    .min(2, 'Please select or enter a department')
    .max(100, 'Department cannot exceed 100 characters')
    .trim(),
  jobTitle: z
    .string()
    .min(2, 'Job title is required')
    .max(100, 'Job title cannot exceed 100 characters')
    .trim(),
  startDate: z
    .string()
    .min(1, 'Start date is required')
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Start date must be in YYYY-MM-DD format'),
  emergencyContact: z
    .string()
    .trim()
    .min(5, 'Emergency contact is required')
    .max(100, 'Emergency contact cannot exceed 100 characters')
    .refine(
      (val) => /\d{10}/.test(val.replace(/\D/g, '')),
      'Must include a 10-digit phone number (e.g., Jane Doe 415-555-0199)'
    ),
  // Optional HR Enhancements
  dateOfBirth: z.string().optional(),
  gender: z.string().optional(),
  maritalStatus: z.string().optional(),
  employmentType: z.string().default('Full-time'),
  workLocation: z.string().default('Hybrid'),
  joiningStatus: z.string().default('Active'),
  salary: z
    .preprocess((val) => (val ? Number(val) : undefined), z.number().int().positive().optional())
    .optional(),
  managerName: z.string().max(100).optional(),
  notes: z.string().optional(),
  profilePhoto: z.string().max(500).optional(),
});

export type ValidatedEmployeeFormData = z.infer<typeof employeeFormSchema>;
