"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const client_1 = require("@prisma/client");
const logger_1 = __importDefault(require("../logger/logger"));
const prisma = new client_1.PrismaClient({
    log: [
        { emit: 'event', level: 'query' },
        { emit: 'event', level: 'error' },
        { emit: 'event', level: 'info' },
        { emit: 'event', level: 'warn' },
    ],
});
prisma.$on('query', (e) => {
    logger_1.default.debug(`Query: ${e.query} - Params: ${e.params} - Duration: ${e.duration}ms`);
});
prisma.$on('error', (e) => {
    logger_1.default.error(`Prisma Error: ${e.message}`);
});
prisma.$on('info', (e) => {
    logger_1.default.info(`Prisma Info: ${e.message}`);
});
prisma.$on('warn', (e) => {
    logger_1.default.warn(`Prisma Warn: ${e.message}`);
});
const connectDB = async () => {
    try {
        await prisma.$connect();
        logger_1.default.info('Database connected successfully via Prisma Client');
    }
    catch (error) {
        logger_1.default.error('Failed to connect to the database:', error);
        process.exit(1);
    }
};
exports.connectDB = connectDB;
exports.default = prisma;
