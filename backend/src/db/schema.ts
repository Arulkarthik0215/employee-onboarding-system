import {
  pgTable,
  uuid,
  varchar,
  text,
  date,
  integer,
  timestamp,
  index,
} from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const employees = pgTable(
  'employees',
  {
    // Primary Key (UUID)
    id: uuid('id').defaultRandom().primaryKey(),

    // Auto-generated like EMP0001
    employeeId: varchar('employee_id', { length: 20 }).notNull().unique(),

    // Personal Details
    firstName: varchar('first_name', { length: 50 }).notNull(),
    lastName: varchar('last_name', { length: 50 }).notNull(),
    email: varchar('email', { length: 255 }).notNull().unique(),
    phoneNumber: varchar('phone_number', { length: 20 }).notNull().unique(),
    dateOfBirth: date('date_of_birth'),
    gender: varchar('gender', { length: 30 }),
    maritalStatus: varchar('marital_status', { length: 30 }),
    profilePhoto: varchar('profile_photo', { length: 500 }),

    // Address
    streetAddress: varchar('street_address', { length: 255 }).notNull(),
    city: varchar('city', { length: 100 }).notNull(),
    state: varchar('state', { length: 50 }).notNull(),
    zipCode: varchar('zip_code', { length: 15 }).notNull(),

    // Job Details
    department: varchar('department', { length: 100 }).notNull(),
    jobTitle: varchar('job_title', { length: 100 }).notNull(),
    startDate: date('start_date').notNull(),
    employmentType: varchar('employment_type', { length: 50 }).notNull().default('Full-time'),
    workLocation: varchar('work_location', { length: 50 }).notNull().default('Hybrid'),
    joiningStatus: varchar('joining_status', { length: 50 }).notNull().default('Active'),
    salary: integer('salary'),
    managerName: varchar('manager_name', { length: 100 }),

    // Emergency Contact
    emergencyContact: varchar('emergency_contact', { length: 100 }).notNull(),

    // Additional Notes & Metadata
    notes: text('notes'),
    createdBy: varchar('created_by', { length: 100 }).default('System'),
    updatedBy: varchar('updated_by', { length: 100 }).default('System'),

    // Timestamps
    createdAt: timestamp('created_at', { mode: 'string' }).notNull().defaultNow(),
    updatedAt: timestamp('updated_at', { mode: 'string' })
      .notNull()
      .defaultNow()
      .$onUpdate(() => sql`now()`),
  },
  (table) => ({
    emailIdx: index('email_idx').on(table.email),
    deptIdx: index('dept_idx').on(table.department),
    nameIdx: index('name_idx').on(table.lastName, table.firstName),
  })
);

export type Employee = typeof employees.$inferSelect;
export type NewEmployee = typeof employees.$inferInsert;
