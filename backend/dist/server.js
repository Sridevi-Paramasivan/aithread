"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
// Load environment variables first
dotenv_1.default.config();
const app_1 = __importDefault(require("./app"));
const db_1 = require("./config/db");
const redis_1 = require("./cache/redis");
const rabbitmq_1 = require("./queue/rabbitmq");
const db_2 = __importDefault(require("./config/db"));
const redis_2 = __importDefault(require("./cache/redis"));
const logger_1 = __importDefault(require("./logger/logger"));
const port = process.env.PORT || 5000;
const startServer = async () => {
    try {
        logger_1.default.info('Initializing services bootstrap...');
        // Initialize Database Connection
        await (0, db_1.connectDB)();
        // Initialize Redis Connection
        await (0, redis_1.connectRedis)();
        // Initialize RabbitMQ Connection
        await (0, rabbitmq_1.connectRabbitMQ)();
        // Start listening
        const server = app_1.default.listen(port, () => {
            logger_1.default.info(`AI Cyber Threat Intel Backend Server running on port ${port} in ${process.env.NODE_ENV} mode`);
        });
        // Graceful shutdown handler
        const gracefulShutdown = async (signal) => {
            logger_1.default.info(`Received ${signal}. Shutting down application gracefully...`);
            server.close(() => {
                logger_1.default.info('Express HTTP server closed.');
            });
            try {
                // Disconnect Prisma
                await db_2.default.$disconnect();
                logger_1.default.info('Database client disconnected.');
                // Disconnect Redis
                if (redis_2.default.isOpen) {
                    await redis_2.default.disconnect();
                    logger_1.default.info('Redis client disconnected.');
                }
                // Close RabbitMQ connection
                try {
                    const rabbitConn = (0, rabbitmq_1.getRabbitMQConnection)();
                    if (rabbitConn) {
                        await rabbitConn.close();
                        logger_1.default.info('RabbitMQ connection closed.');
                    }
                }
                catch (e) {
                    // RabbitMQ might not have been fully connected or already closed
                }
                logger_1.default.info('Graceful shutdown completed successfully. Exiting.');
                process.exit(0);
            }
            catch (err) {
                logger_1.default.error('Error during graceful shutdown:', err);
                process.exit(1);
            }
        };
        process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
        process.on('SIGINT', () => gracefulShutdown('SIGINT'));
    }
    catch (error) {
        logger_1.default.error('Initialization error during server bootstrap:', error);
        process.exit(1);
    }
};
startServer();
