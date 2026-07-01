import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import employeeRoutes from './routes/employee.routes.js';
import { errorHandler } from './middleware/error.middleware.js';

const app: Express = express();

// Security & Logging Middlewares
app.use(helmet());
app.use(cors({ origin: '*', credentials: true }));
app.use(morgan('dev'));

// Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health Check Endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'Employee Onboarding API is operational and healthy',
    timestamp: new Date().toISOString(),
  });
});

// Mount Routes
app.use('/api/employees', employeeRoutes);

// Global 404 handler for undefined routes
app.use('*', (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found on this server.`,
  });
});

// Global Error Handler Middleware
app.use(errorHandler);

export default app;
