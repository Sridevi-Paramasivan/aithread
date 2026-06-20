import amqp from 'amqplib';
import logger from '../logger/logger';

const amqpUrl = process.env.RABBITMQ_URL || 'amqp://localhost:5672';
const queueName = process.env.QUEUE_NAME || 'threat-events';

let connection: amqp.ChannelModel | null = null;
let channel: amqp.Channel | null = null;

export const connectRabbitMQ = async (): Promise<void> => {
  try {
    const conn = await amqp.connect(amqpUrl);
    connection = conn;

    const ch = await conn.createChannel();
    channel = ch;

    await ch.assertQueue(queueName, { durable: true });
    logger.info(`RabbitMQ connected and queue "${queueName}" asserted successfully`);

    conn.on('error', (err) => {
      logger.error('RabbitMQ connection error:', err);
    });

    conn.on('close', () => {
      logger.warn('RabbitMQ connection closed. Attempting to reconnect...');
    });
  } catch (error) {
    logger.error('Failed to connect to RabbitMQ:', error);
  }
};

export const getChannel = (): amqp.Channel => {
  if (!channel) {
    throw new Error('RabbitMQ channel has not been initialized. Call connectRabbitMQ first.');
  }
  return channel;
};

export const getRabbitMQConnection = (): amqp.ChannelModel => {
  if (!connection) {
    throw new Error('RabbitMQ connection has not been initialized. Call connectRabbitMQ first.');
  }
  return connection;
};


