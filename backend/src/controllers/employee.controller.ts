import { Request, Response, NextFunction } from 'express';
import { EmployeeService } from '../services/employee.service.js';
import { createEmployeeSchema, updateEmployeeSchema } from '../utils/validation.js';
import { EmployeeQueryOptions } from '../types/index.js';

export class EmployeeController {
  /**
   * Create a new employee
   * POST /api/employees
   */
  static async createEmployee(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // Validate request body with Zod
      const validatedData = createEmployeeSchema.parse(req.body);

      // Call service layer
      const newEmployee = await EmployeeService.createEmployee(validatedData as any);

      // Return success response
      res.status(201).json({
        success: true,
        data: newEmployee,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get all employees with pagination, search, and sorting
   * GET /api/employees
   */
  static async getEmployees(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const queryOptions: EmployeeQueryOptions = {
        page: req.query.page ? parseInt(req.query.page as string, 10) : 1,
        limit: req.query.limit ? parseInt(req.query.limit as string, 10) : 10,
        search: req.query.search as string,
        sortBy: req.query.sortBy as 'name' | 'department' | 'startDate' | 'createdAt',
        sortOrder: (req.query.sortOrder as 'asc' | 'desc') || 'desc',
      };

      const result = await EmployeeService.getEmployees(queryOptions);

      res.status(200).json({
        success: true,
        data: result.data,
        pagination: result.pagination,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get a single employee by ID
   * GET /api/employees/:id
   */
  static async getEmployeeById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const employee = await EmployeeService.getEmployeeById(id);

      if (!employee) {
        res.status(404).json({
          success: false,
          message: 'Employee not found',
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: employee,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update an existing employee
   * PUT /api/employees/:id
   */
  static async updateEmployee(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      // Check if employee exists first
      const existingEmployee = await EmployeeService.getEmployeeById(id);
      if (!existingEmployee) {
        res.status(404).json({
          success: false,
          message: 'Employee not found',
        });
        return;
      }

      // Validate update payload
      const validatedData = updateEmployeeSchema.parse(req.body);

      const updatedEmployee = await EmployeeService.updateEmployee(id, validatedData as any);

      res.status(200).json({
        success: true,
        data: updatedEmployee,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete an employee
   * DELETE /api/employees/:id
   */
  static async deleteEmployee(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      const deleted = await EmployeeService.deleteEmployee(id);

      if (!deleted) {
        res.status(404).json({
          success: false,
          message: 'Employee not found or already deleted',
        });
        return;
      }

      res.status(200).json({
        success: true,
        message: 'Employee deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}
