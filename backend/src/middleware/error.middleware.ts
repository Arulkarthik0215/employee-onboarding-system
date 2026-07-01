import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { DatabaseError } from 'pg';

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('[Error Middleware]:', err);

  // 1. Zod Validation Error
  if (err instanceof ZodError) {
    const errorMessages = err.errors.map((e) => `${e.path.join('.')}: ${e.message}`).join('; ');
    res.status(400).json({
      success: false,
      message: `Validation Error: ${errorMessages}`,
    });
    return;
  }

  // 2. PostgreSQL Database Errors (e.g., duplicate unique keys)
  if (typeof err === 'object' && err !== null && 'code' in err) {
    const dbError = err as DatabaseError;

    // Postgres code 23505 is unique violation
    if (dbError.code === '23505') {
      const detail = dbError.detail || '';
      if (detail.includes('email')) {
        res.status(409).json({
          success: false,
          message: 'Duplicate Error: An employee with this email address already exists.',
        });
        return;
      }
      if (detail.includes('phone_number') || detail.includes('phone')) {
        res.status(409).json({
          success: false,
          message: 'Duplicate Error: An employee with this phone number already exists.',
        });
        return;
      }
      res.status(409).json({
        success: false,
        message: 'Duplicate Error: A record with this unique field already exists.',
      });
      return;
    }

    // Handle invalid UUID format (Postgres code 22P02)
    if (dbError.code === '22P02') {
      res.status(400).json({
        success: false,
        message: 'Invalid identifier format provided.',
      });
      return;
    }

    // Other database errors
    res.status(500).json({
      success: false,
      message: 'Database Error: A database operation failed while processing your request.',
    });
    return;
  }

  // 3. Custom error messages with status code
  if (err instanceof Error) {
    res.status(500).json({
      success: false,
      message: err.message || 'Internal Server Error',
    });
    return;
  }

  // 4. Default Fallback
  res.status(500).json({
    success: false,
    message: 'An unexpected server error occurred.',
  });
};
