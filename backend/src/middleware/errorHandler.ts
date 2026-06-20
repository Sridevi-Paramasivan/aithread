import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import logger from '../logger/logger';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  let statusCode = 500;
  let message = 'Internal Server Error';
  let details: any = null;

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    details = err.details;
  } else {
    // Log unexpected system crashes or libraries throwing error
    logger.error(`Unhandled exception in request [${req.method} ${req.originalUrl}]:`, err);
  }

  // Log operational/known errors at warnings level
  if (err instanceof AppError && statusCode < 500) {
    logger.warn(`Operational Warning [${statusCode}] [${req.method} ${req.originalUrl}]: ${message}`);
  }

  const isDevelopment = process.env.NODE_ENV === 'development';

  res.status(statusCode).json({
    success: false,
    message,
    error: {
      ...(details ? { details } : {}),
      ...(isDevelopment ? { stack: err.stack } : {}),
    },
  });
};
