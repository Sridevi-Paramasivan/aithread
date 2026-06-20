"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errors_1 = require("../utils/errors");
const logger_1 = __importDefault(require("../logger/logger"));
const errorHandler = (err, req, res, _next) => {
    let statusCode = 500;
    let message = 'Internal Server Error';
    let details = null;
    if (err instanceof errors_1.AppError) {
        statusCode = err.statusCode;
        message = err.message;
        details = err.details;
    }
    else {
        // Log unexpected system crashes or libraries throwing error
        logger_1.default.error(`Unhandled exception in request [${req.method} ${req.originalUrl}]:`, err);
    }
    // Log operational/known errors at warnings level
    if (err instanceof errors_1.AppError && statusCode < 500) {
        logger_1.default.warn(`Operational Warning [${statusCode}] [${req.method} ${req.originalUrl}]: ${message}`);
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
exports.errorHandler = errorHandler;
