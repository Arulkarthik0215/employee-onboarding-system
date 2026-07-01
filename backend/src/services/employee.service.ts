import { eq, ilike, or, desc, asc, sql, count } from 'drizzle-orm';
import { db } from '../db/db.js';
import { employees, Employee, NewEmployee } from '../db/schema.js';
import { EmployeeQueryOptions } from '../types/index.js';

export class EmployeeService {
  /**
   * Generates a unique Employee ID like EMP0001
   */
  private static async generateEmployeeId(): Promise<string> {
    const latestEmployee = await db
      .select({ employeeId: employees.employeeId })
      .from(employees)
      .orderBy(desc(employees.createdAt))
      .limit(1);

    if (latestEmployee.length === 0 || !latestEmployee[0].employeeId) {
      return 'EMP0001';
    }

    const lastId = latestEmployee[0].employeeId;
    const numPart = parseInt(lastId.replace(/\D/g, ''), 10);
    if (isNaN(numPart)) {
      return 'EMP0001';
    }

    const nextNum = numPart + 1;
    return `EMP${nextNum.toString().padStart(4, '0')}`;
  }

  /**
   * Create a new employee record
   */
  static async createEmployee(data: Omit<NewEmployee, 'id' | 'employeeId'>): Promise<Employee> {
    const employeeId = await this.generateEmployeeId();

    const [newEmployee] = await db
      .insert(employees)
      .values({
        ...data,
        employeeId,
      })
      .returning();

    return newEmployee;
  }

  /**
   * Get paginated, searched, and sorted list of employees
   */
  static async getEmployees(options: EmployeeQueryOptions = {}) {
    const page = Math.max(1, Number(options.page) || 1);
    const limit = Math.max(1, Math.min(100, Number(options.limit) || 10));
    const offset = (page - 1) * limit;
    const searchTerm = options.search?.trim();

    // Build filter conditions
    let whereCondition = undefined;
    if (searchTerm) {
      const searchPattern = `%${searchTerm}%`;
      whereCondition = or(
        ilike(employees.firstName, searchPattern),
        ilike(employees.lastName, searchPattern),
        ilike(employees.email, searchPattern),
        ilike(employees.department, searchPattern),
        ilike(employees.jobTitle, searchPattern),
        ilike(employees.employeeId, searchPattern)
      );
    }

    // Determine sorting
    const sortBy = options.sortBy || 'createdAt';
    const sortOrder = options.sortOrder || 'desc';

    let orderExpression;
    if (sortBy === 'name') {
      orderExpression = sortOrder === 'asc' ? asc(employees.lastName) : desc(employees.lastName);
    } else if (sortBy === 'department') {
      orderExpression = sortOrder === 'asc' ? asc(employees.department) : desc(employees.department);
    } else if (sortBy === 'startDate') {
      orderExpression = sortOrder === 'asc' ? asc(employees.startDate) : desc(employees.startDate);
    } else {
      orderExpression = sortOrder === 'asc' ? asc(employees.createdAt) : desc(employees.createdAt);
    }

    // Execute queries in parallel: count total records and fetch paginated list
    const [totalResult, data] = await Promise.all([
      db
        .select({ value: count() })
        .from(employees)
        .where(whereCondition),
      db
        .select()
        .from(employees)
        .where(whereCondition)
        .orderBy(orderExpression)
        .limit(limit)
        .offset(offset),
    ]);

    const total = totalResult[0]?.value || 0;
    const totalPages = Math.ceil(total / limit);

    return {
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  }

  /**
   * Get a single employee by UUID
   */
  static async getEmployeeById(id: string): Promise<Employee | null> {
    const [employee] = await db
      .select()
      .from(employees)
      .where(eq(employees.id, id))
      .limit(1);

    return employee || null;
  }

  /**
   * Update an existing employee
   */
  static async updateEmployee(id: string, data: Partial<NewEmployee>): Promise<Employee | null> {
    const [updatedEmployee] = await db
      .update(employees)
      .set({
        ...data,
        updatedAt: new Date().toISOString(),
      })
      .where(eq(employees.id, id))
      .returning();

    return updatedEmployee || null;
  }

  /**
   * Delete an employee record
   */
  static async deleteEmployee(id: string): Promise<boolean> {
    const deleted = await db
      .delete(employees)
      .where(eq(employees.id, id))
      .returning({ id: employees.id });

    return deleted.length > 0;
  }
}
