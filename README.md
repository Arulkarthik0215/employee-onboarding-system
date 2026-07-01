# Production-Ready Employee Onboarding Management System

A state-of-the-art, full-stack HR Onboarding Management application built with modern web technologies, adhering to enterprise design patterns, strict validation, layered backend architecture, and dynamic UI aesthetics.

---

## 🚀 Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS (Custom curated HSL color palette, dark mode ready, smooth animations)
- **Form Management**: React Hook Form
- **Validation**: Zod with `@hookform/resolvers`
- **HTTP Client**: Axios with interceptors and robust error handling
- **Icons & UI**: Lucide Icons, glassmorphism design tokens, micro-animations

### Backend
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Drizzle ORM (`drizzle-orm`, `drizzle-kit`)
- **Security & Logging**: `helmet`, `cors`, `morgan`, `dotenv`
- **Validation**: Strict Zod schemas at controller/service boundaries
- **Dev Tools**: `nodemon`, `tsx`

---

## 📁 Folder Structure

```
employee-onboarding/
│
├── frontend/                   # Next.js 15 App Router Frontend
│   ├── app/                    # App Router pages and layout
│   │   ├── layout.tsx
│   │   ├── page.tsx            # Main HR Dashboard landing page
│   │   └── globals.css         # Tailwind tokens & utility styles
│   ├── components/             # Modular React components
│   │   ├── ui/                 # Reusable primitive UI components (Button, Input, Select, Modal, Toast, Skeleton, EmptyState)
│   │   ├── EmployeeForm.tsx    # Create & Edit form with inline Zod validation
│   │   ├── EmployeeTable.tsx   # Data table with sorting & actions
│   │   ├── EmployeeSearch.tsx  # Interactive search bar
│   │   └── Pagination.tsx      # Table pagination controls
│   ├── lib/                    # Shared utilities and helpers
│   │   └── validation.ts       # Frontend Zod schemas
│   ├── services/               # Axios API integration
│   │   └── api.ts              # Reusable REST client methods
│   ├── types/                  # TypeScript definitions
│   │   └── employee.ts         # Data models and API types
│   ├── package.json
│   ├── tsconfig.json
│   └── tailwind.config.ts
│
├── backend/                    # Express.js + TypeScript Backend
│   ├── src/
│   │   ├── db/                 # Database layer
│   │   │   ├── db.ts           # PostgreSQL connection pool & Drizzle instance
│   │   │   └── schema.ts       # Complete schema definitions with recommended HR fields
│   │   ├── routes/             # REST API routing
│   │   │   └── employee.routes.ts
│   │   ├── controllers/        # Request handling & HTTP response formatting
│   │   │   └── employee.controller.ts
│   │   ├── services/           # Business logic & Drizzle ORM queries (No SQL in controllers!)
│   │   │   └── employee.service.ts
│   │   ├── middleware/         # Express middleware
│   │   │   └── error.middleware.ts # Global error handler (validation, duplicates, DB errors)
│   │   ├── utils/              # Utilities & validation
│   │   │   └── validation.ts   # Backend Zod validation schemas
│   │   ├── types/              # TypeScript definitions
│   │   │   └── index.ts
│   │   ├── app.ts              # Express application setup
│   │   └── server.ts           # Server entry point (PORT 5000)
│   ├── drizzle/                # Generated SQL migrations
│   ├── drizzle.config.ts       # Drizzle Kit configuration
│   ├── package.json
│   └── tsconfig.json
│
├── README.md                   # Comprehensive project documentation
└── package.json                # Root monorepo workspace scripts
```

---

## 🏗️ Architecture & Design Patterns

The backend strictly enforces a **Layered Architecture**:
```
Routes  ──►  Controllers  ──►  Services  ──►  Database (Drizzle ORM)
```
- **Controllers** have **ZERO SQL or ORM queries**. They solely receive requests, trigger Zod validation, call service methods, and return formatted JSON responses.
- **Services** encapsulate all database interactions, ID generation (`EMP0001` format), pagination calculations, filtering, and sorting logic.
- **Global Error Middleware** guarantees consistent JSON error payloads across all failure modes (including Postgres error code `23505` for duplicate emails/phone numbers).

---

## ⚙️ Environment Variables

Create `.env` files in both the `backend/` and `frontend/` directories:

### Backend (`backend/.env`)
```env
# PostgreSQL Connection String (replace with your credentials or local DB instance)
DATABASE_URL=postgresql://postgres:password@localhost:5432/employee_onboarding
PORT=5000
NODE_ENV=development
```

### Frontend (`frontend/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

---

## 🛠️ Installation & Running Locally

We provide root concurrent scripts for a seamless developer experience:

### 1. Install All Dependencies
From the root directory (`employee-onboarding/`), run:
```bash
npm run install:all
```
*(Or install manually: `npm install` in root, then `cd backend && npm install`, then `cd ../frontend && npm install`)*

### 2. Configure PostgreSQL Database
Make sure you have a PostgreSQL database running. You can use Docker or a local PostgreSQL instance:
```bash
# Optional: Quick Docker run for local testing
docker run --name postgres-onboarding -e POSTGRES_PASSWORD=password -e POSTGRES_DB=employee_onboarding -p 5432:5432 -d postgres:16-alpine
```

### 3. Run Database Migrations / Schema Push
Push the Drizzle ORM schema directly to your database:
```bash
npm run db:push
```
*(Or navigate to `backend/` and run `npx drizzle-kit push`)*

To generate standard migration files:
```bash
npm run db:generate
```

### 4. Start Development Servers Concurrently
Start both the Express API server (`http://localhost:5000`) and the Next.js frontend (`http://localhost:3000`) with one command:
```bash
npm run dev
```

---

## 🗄️ Sample SQL Migration

When you generate migrations with Drizzle ORM, it produces pure SQL like the following sample (`backend/drizzle/0000_initial.sql`):

```sql
CREATE TABLE IF NOT EXISTS "employees" (
    "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
    "employee_id" varchar(20) NOT NULL UNIQUE,
    "first_name" varchar(50) NOT NULL,
    "last_name" varchar(50) NOT NULL,
    "email" varchar(255) NOT NULL UNIQUE,
    "phone_number" varchar(20) NOT NULL UNIQUE,
    "street_address" varchar(255) NOT NULL,
    "city" varchar(100) NOT NULL,
    "state" varchar(50) NOT NULL,
    "zip_code" varchar(15) NOT NULL,
    "department" varchar(100) NOT NULL,
    "job_title" varchar(100) NOT NULL,
    "start_date" date NOT NULL,
    "emergency_contact" varchar(100) NOT NULL,
    "employment_type" varchar(50) DEFAULT 'Full-time' NOT NULL,
    "work_location" varchar(50) DEFAULT 'Hybrid' NOT NULL,
    "joining_status" varchar(50) DEFAULT 'Active' NOT NULL,
    "salary" integer,
    "manager_name" varchar(100),
    "notes" text,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "email_idx" ON "employees" ("email");
CREATE INDEX IF NOT EXISTS "dept_idx" ON "employees" ("department");
```

---

## 📡 API Endpoints & Postman Sample Requests

All endpoints are prefixed with `http://localhost:5000/api`.

### 1. Create Employee
- **Method**: `POST`
- **URL**: `/api/employees`
- **Headers**: `Content-Type: application/json`
- **Body**:
```json
{
  "firstName": "Sarah",
  "lastName": "Jenkins",
  "email": "sarah.jenkins@company.com",
  "phoneNumber": "4155552671",
  "streetAddress": "742 Evergreen Terrace",
  "city": "Springfield",
  "state": "CA",
  "zipCode": "94102",
  "department": "Engineering",
  "jobTitle": "Senior Lead Architect",
  "startDate": "2026-07-15",
  "emergencyContact": "Michael Jenkins (415-555-8899)",
  "employmentType": "Full-time",
  "work_location": "Hybrid",
  "joiningStatus": "Active",
  "salary": 165000,
  "managerName": "David Vance"
}
```
- **Success Response** (`201 Created`):
```json
{
  "success": true,
  "data": {
    "id": "c82b415a-8b1e-4d3f-9172-23c31885f91a",
    "employeeId": "EMP0001",
    "firstName": "Sarah",
    "lastName": "Jenkins",
    "email": "sarah.jenkins@company.com",
    "phoneNumber": "4155552671",
    "department": "Engineering",
    "jobTitle": "Senior Lead Architect",
    "startDate": "2026-07-15",
    "createdAt": "2026-07-01T17:30:00.000Z",
    "updatedAt": "2026-07-01T17:30:00.000Z"
  }
}
```

### 2. Get All Employees (with Pagination, Search, and Sorting)
- **Method**: `GET`
- **URL**: `/api/employees?page=1&limit=10&search=Eng&sortBy=name&sortOrder=asc`
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "data": [
    {
      "id": "c82b415a-8b1e-4d3f-9172-23c31885f91a",
      "employeeId": "EMP0001",
      "firstName": "Sarah",
      "lastName": "Jenkins",
      "email": "sarah.jenkins@company.com",
      "phoneNumber": "4155552671",
      "department": "Engineering",
      "jobTitle": "Senior Lead Architect",
      "startDate": "2026-07-15"
    }
  ],
  "pagination": {
    "total": 1,
    "page": 1,
    "limit": 10,
    "totalPages": 1
  }
}
```

### 3. Get Employee by ID
- **Method**: `GET`
- **URL**: `/api/employees/c82b415a-8b1e-4d3f-9172-23c31885f91a`

### 4. Update Employee
- **Method**: `PUT`
- **URL**: `/api/employees/c82b415a-8b1e-4d3f-9172-23c31885f91a`
- **Body**: Same as POST (partial or full updates supported).

### 5. Delete Employee
- **Method**: `DELETE`
- **URL**: `/api/employees/c82b415a-8b1e-4d3f-9172-23c31885f91a`
- **Success Response** (`200 OK`):
```json
{
  "success": true,
  "message": "Employee deleted successfully"
}
```

---

## 🌟 Bonus Features & UI Highlights
1. **Dynamic HR Dashboard Design**: Sleek glassmorphic cards, curated typography, vibrant status pills, and interactive hover animations.
2. **Reusable Component Architecture**: Fully modular `Button`, `Input`, `Select`, `Modal`, `Toast`, `LoadingSkeleton`, and `EmptyState` primitives.
3. **Optimized Form UX**: Inline Zod error messaging with red border highlights, auto-reset on creation, and smooth edit mode transition changing the action button from `"Submit Employee"` to `"Save Changes"`.
4. **Interactive Data Table**: Integrated real-time search, column header click-sorting, custom confirmation modal on delete, and robust pagination controls.
