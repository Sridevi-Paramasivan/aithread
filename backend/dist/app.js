"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const routes_1 = __importDefault(require("./routes"));
const errorHandler_1 = require("./middleware/errorHandler");
const logger_1 = __importDefault(require("./logger/logger"));
const errors_1 = require("./utils/errors");
const app = (0, express_1.default)();
// Parse JSON and URL encoded bodies
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Enable CORS
app.use((0, cors_1.default)({
    origin: '*', // We can restrict this in production configurations
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));
// Request logging middleware
app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        const duration = Date.now() - start;
        logger_1.default.info(`HTTP ${req.method} ${req.originalUrl} - Status: ${res.statusCode} - Duration: ${duration}ms`);
    });
    next();
});
// Bind routing namespace
app.use('/api', routes_1.default);
// Handle 404 Route Not Found
app.use((req, _res, next) => {
    next(new errors_1.NotFoundError(`Route ${req.method} ${req.originalUrl} not found`));
});
// Register Global Error Handler
app.use(errorHandler_1.errorHandler);
exports.default = app;
