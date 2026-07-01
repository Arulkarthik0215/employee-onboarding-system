-- Sample Drizzle ORM SQL Migration
-- Migration: 0000_initial.sql

CREATE TABLE IF NOT EXISTS "employees" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "employee_id" varchar(20) NOT NULL UNIQUE,
    "first_name" varchar(50) NOT NULL,
    "last_name" varchar(50) NOT NULL,
    "email" varchar(255) NOT NULL UNIQUE,
    "phone_number" varchar(20) NOT NULL UNIQUE,
    "date_of_birth" date,
    "gender" varchar(30),
    "marital_status" varchar(30),
    "profile_photo" varchar(500),
    "street_address" varchar(255) NOT NULL,
    "city" varchar(100) NOT NULL,
    "state" varchar(50) NOT NULL,
    "zip_code" varchar(15) NOT NULL,
    "department" varchar(100) NOT NULL,
    "job_title" varchar(100) NOT NULL,
    "start_date" date NOT NULL,
    "employment_type" varchar(50) DEFAULT 'Full-time' NOT NULL,
    "work_location" varchar(50) DEFAULT 'Hybrid' NOT NULL,
    "joining_status" varchar(50) DEFAULT 'Active' NOT NULL,
    "salary" integer,
    "manager_name" varchar(100),
    "emergency_contact" varchar(100) NOT NULL,
    "notes" text,
    "created_by" varchar(100) DEFAULT 'System',
    "updated_by" varchar(100) DEFAULT 'System',
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "email_idx" ON "employees" ("email");
CREATE INDEX IF NOT EXISTS "dept_idx" ON "employees" ("department");
CREATE INDEX IF NOT EXISTS "name_idx" ON "employees" ("last_name", "first_name");
