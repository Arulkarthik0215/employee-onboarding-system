import { Router } from 'express';
import { EmployeeController } from '../controllers/employee.controller.js';

const router = Router();

// GET all employees (with pagination, search, sorting)
router.get('/', EmployeeController.getEmployees);

// GET employee by ID
router.get('/:id', EmployeeController.getEmployeeById);

// POST create new employee
router.post('/', EmployeeController.createEmployee);

// PUT update employee by ID
router.put('/:id', EmployeeController.updateEmployee);

// DELETE employee by ID
router.delete('/:id', EmployeeController.deleteEmployee);

export default router;
