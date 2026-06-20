import { body } from 'express-validator';

export const registerValidator = [
  body('email').isEmail().withMessage('Please enter a valid email address').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('name').notEmpty().withMessage('Name is required').trim(),
  body('role').optional().isIn(['ADMIN', 'ANALYST', 'USER']).withMessage('Invalid role specify'),
];

export const loginValidator = [
  body('email').isEmail().withMessage('Please enter a valid email address').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];
