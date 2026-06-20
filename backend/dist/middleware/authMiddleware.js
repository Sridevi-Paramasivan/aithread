"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const errors_1 = require("../utils/errors");
const logger_1 = __importDefault(require("../logger/logger"));
const jwtSecret = process.env.JWT_SECRET || 'supersecretkey';
const authenticate = (req, _res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new errors_1.UnauthorizedError('Authentication token missing or invalid');
    }
    const token = authHeader.split(' ')[1];
    try {
        const decoded = jsonwebtoken_1.default.verify(token, jwtSecret);
        req.user = decoded;
        next();
    }
    catch (error) {
        logger_1.default.warn('Token verification failed:', error);
        throw new errors_1.UnauthorizedError('Invalid or expired authentication token');
    }
};
exports.authenticate = authenticate;
const authorize = (...allowedRoles) => {
    return (req, _res, next) => {
        if (!req.user) {
            throw new errors_1.UnauthorizedError('User authentication required');
        }
        if (!allowedRoles.includes(req.user.role)) {
            logger_1.default.warn(`User ${req.user.email} with role ${req.user.role} attempted unauthorized access`);
            throw new errors_1.ForbiddenError('Unauthorized access to this resource');
        }
        next();
    };
};
exports.authorize = authorize;
