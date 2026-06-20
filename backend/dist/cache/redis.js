"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectRedis = void 0;
const redis_1 = require("redis");
const logger_1 = __importDefault(require("../logger/logger"));
const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379';
const redisClient = (0, redis_1.createClient)({
    url: redisUrl,
});
redisClient.on('error', (err) => {
    logger_1.default.error('Redis client error:', err);
});
redisClient.on('connect', () => {
    logger_1.default.info('Redis client connecting...');
});
redisClient.on('ready', () => {
    logger_1.default.info('Redis client connected and ready');
});
const connectRedis = async () => {
    try {
        await redisClient.connect();
    }
    catch (error) {
        logger_1.default.error('Failed to initialize Redis:', error);
    }
};
exports.connectRedis = connectRedis;
exports.default = redisClient;
