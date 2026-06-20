"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginValidator = exports.registerValidator = void 0;
const express_validator_1 = require("express-validator");
exports.registerValidator = [
    (0, express_validator_1.body)('email').isEmail().withMessage('Please enter a valid email address').normalizeEmail(),
    (0, express_validator_1.body)('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
    (0, express_validator_1.body)('name').notEmpty().withMessage('Name is required').trim(),
    (0, express_validator_1.body)('role').optional().isIn(['ADMIN', 'ANALYST', 'USER']).withMessage('Invalid role specify'),
];
exports.loginValidator = [
    (0, express_validator_1.body)('email').isEmail().withMessage('Please enter a valid email address').normalizeEmail(),
    (0, express_validator_1.body)('password').notEmpty().withMessage('Password is required'),
];
