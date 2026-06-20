import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { Role } from '@prisma/client';
import { UnauthorizedError, ForbiddenError } from '../utils/errors';
import { UserPayload } from '../types/express';
import logger from '../logger/logger';

const jwtSecret = process.env.JWT_SECRET || 'supersecretkey';

export const authenticate = (req: Request, _res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new UnauthorizedError('Authentication token missing or invalid');
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, jwtSecret) as UserPayload;
    req.user = decoded;
    next();
  } catch (error) {
    logger.warn('Token verification failed:', error);
    throw new UnauthorizedError('Invalid or expired authentication token');
  }
};

export const authorize = (...allowedRoles: Role[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new UnauthorizedError('User authentication required');
    }

    if (!allowedRoles.includes(req.user.role)) {
      logger.warn(`User ${req.user.email} with role ${req.user.role} attempted unauthorized access`);
      throw new ForbiddenError('Unauthorized access to this resource');
    }

    next();
  };
};
