"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRabbitMQConnection = exports.getChannel = exports.connectRabbitMQ = void 0;
const amqplib_1 = __importDefault(require("amqplib"));
const logger_1 = __importDefault(require("../logger/logger"));
const amqpUrl = process.env.RABBITMQ_URL || 'amqp://localhost:5672';
const queueName = process.env.QUEUE_NAME || 'threat-events';
let connection = null;
let channel = null;
const connectRabbitMQ = async () => {
    try {
        const conn = await amqplib_1.default.connect(amqpUrl);
        connection = conn;
        const ch = await conn.createChannel();
        channel = ch;
        await ch.assertQueue(queueName, { durable: true });
        logger_1.default.info(`RabbitMQ connected and queue "${queueName}" asserted successfully`);
        conn.on('error', (err) => {
            logger_1.default.error('RabbitMQ connection error:', err);
        });
        conn.on('close', () => {
            logger_1.default.warn('RabbitMQ connection closed. Attempting to reconnect...');
        });
    }
    catch (error) {
        logger_1.default.error('Failed to connect to RabbitMQ:', error);
    }
};
exports.connectRabbitMQ = connectRabbitMQ;
const getChannel = () => {
    if (!channel) {
        throw new Error('RabbitMQ channel has not been initialized. Call connectRabbitMQ first.');
    }
    return channel;
};
exports.getChannel = getChannel;
const getRabbitMQConnection = () => {
    if (!connection) {
        throw new Error('RabbitMQ connection has not been initialized. Call connectRabbitMQ first.');
    }
    return connection;
};
exports.getRabbitMQConnection = getRabbitMQConnection;
