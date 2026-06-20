"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHealth = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const db_1 = __importDefault(require("../config/db"));
const redis_1 = __importDefault(require("../cache/redis"));
const rabbitmq_1 = require("../queue/rabbitmq");
const logger_1 = __importDefault(require("../logger/logger"));
exports.getHealth = (0, asyncHandler_1.asyncHandler)(async (_req, res) => {
    let dbStatus = 'Disconnected';
    let redisStatus = 'Disconnected';
    let rabbitStatus = 'Disconnected';
    // Check database
    try {
        await db_1.default.$queryRaw `SELECT 1`;
        dbStatus = 'Connected';
    }
    catch (error) {
        logger_1.default.error('Healthcheck - PostgreSQL connection failed:', error);
    }
    // Check Redis
    try {
        if (redis_1.default.isOpen) {
            await redis_1.default.ping();
            redisStatus = 'Connected';
        }
    }
    catch (error) {
        logger_1.default.error('Healthcheck - Redis ping failed:', error);
    }
    // Check RabbitMQ
    try {
        const channel = (0, rabbitmq_1.getChannel)();
        if (channel) {
            rabbitStatus = 'Connected';
        }
    }
    catch (error) {
        logger_1.default.error('Healthcheck - RabbitMQ channel missing:', error);
    }
    const isAllConnected = dbStatus === 'Connected' &&
        redisStatus === 'Connected' &&
        rabbitStatus === 'Connected';
    res.status(isAllConnected ? 200 : 503).json({
        success: true,
        status: isAllConnected ? 'OK' : 'Degraded',
        database: dbStatus,
        redis: redisStatus,
        rabbitmq: rabbitStatus,
        timestamp: new Date().toISOString(),
    });
});
