import { z } from 'zod';

export const createEmployeeSchema = z.object({
  firstName: z
    .string({ required_error: 'First name is required' })
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name cannot exceed 50 characters')
    .trim(),
  lastName: z
    .string({ required_error: 'Last name is required' })
    .min(1, 'Last name is required')
    .max(50, 'Last name cannot exceed 50 characters')
    .trim(),
  email: z
    .string({ required_error: 'Email is required' })
    .email('Invalid email address format')
    .max(255, 'Email cannot exceed 255 characters')
    .toLowerCase()
    .trim(),
  phoneNumber: z
    .string({ required_error: 'Phone number is required' })
    .regex(/^\d{10}$/, 'Phone number must be exactly 10 digits')
    .trim(),
  streetAddress: z
    .string({ required_error: 'Street address is required' })
    .min(5, 'Street address must be at least 5 characters')
    .max(255, 'Street address cannot exceed 255 characters')
    .trim(),
  city: z
    .string({ required_error: 'City is required' })
    .min(2, 'City must be at least 2 characters')
    .max(100, 'City cannot exceed 100 characters')
    .trim(),
  state: z
    .string({ required_error: 'State is required' })
    .min(2, 'State must be at least 2 characters')
    .max(50, 'State cannot exceed 50 characters')
    .trim(),
  zipCode: z
    .string({ required_error: 'Zip code is required' })
    .regex(/^\d{5,6}$/, 'Zip code must be 5 to 6 digits')
    .trim(),
  department: z
    .string({ required_error: 'Department is required' })
    .min(2, 'Department is required')
    .max(100, 'Department cannot exceed 100 characters')
    .trim(),
  jobTitle: z
    .string({ required_error: 'Job title is required' })
    .min(2, 'Job title is required')
    .max(100, 'Job title cannot exceed 100 characters')
    .trim(),
  startDate: z
    .string({ required_error: 'Start date is required' })
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Start date must be in YYYY-MM-DD format'),
  emergencyContact: z
    .string({ required_error: 'Emergency contact is required' })
    .trim()
    .min(5, 'Emergency contact is required')
    .max(100, 'Emergency contact cannot exceed 100 characters')
    .refine(
      (val) => /\d{10}/.test(val.replace(/\D/g, '')),
      'Emergency contact must include a valid 10-digit phone number'
    ),
  // Optional HR Enhancements
  dateOfBirth: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Date of birth must be in YYYY-MM-DD format')
    .optional()
    .nullable(),
  gender: z.string().max(30).optional().nullable(),
  maritalStatus: z.string().max(30).optional().nullable(),
  employmentType: z.string().default('Full-time'),
  workLocation: z.string().default('Hybrid'),
  joiningStatus: z.string().default('Active'),
  salary: z.number().int().positive().optional().nullable(),
  managerName: z.string().max(100).optional().nullable(),
  notes: z.string().optional().nullable(),
  profilePhoto: z.string().max(500).optional().nullable(),
});

export const updateEmployeeSchema = createEmployeeSchema.partial();

export type ValidatedCreateEmployee = z.infer<typeof createEmployeeSchema>;
export type ValidatedUpdateEmployee = z.infer<typeof updateEmployeeSchema>;
