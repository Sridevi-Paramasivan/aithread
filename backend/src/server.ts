import dotenv from 'dotenv';
// Load environment variables first
dotenv.config();

import app from './app';
import { connectDB } from './config/db';
import { connectRedis } from './cache/redis';
import { connectRabbitMQ, getRabbitMQConnection } from './queue/rabbitmq';
import prisma from './config/db';
import redisClient from './cache/redis';
import logger from './logger/logger';

const port = process.env.PORT || 5000;

const startServer = async () => {
  try {
    logger.info('Initializing services bootstrap...');

    // Initialize Database Connection
    await connectDB();

    // Initialize Redis Connection
    await connectRedis();

    // Initialize RabbitMQ Connection
    await connectRabbitMQ();

    // Start listening
    const server = app.listen(port, () => {
      logger.info(`AI Cyber Threat Intel Backend Server running on port ${port} in ${process.env.NODE_ENV} mode`);
    });

    // Graceful shutdown handler
    const gracefulShutdown = async (signal: string) => {
      logger.info(`Received ${signal}. Shutting down application gracefully...`);
      
      server.close(() => {
        logger.info('Express HTTP server closed.');
      });

      try {
        // Disconnect Prisma
        await prisma.$disconnect();
        logger.info('Database client disconnected.');

        // Disconnect Redis
        if (redisClient.isOpen) {
          await redisClient.disconnect();
          logger.info('Redis client disconnected.');
        }

        // Close RabbitMQ connection
        try {
          const rabbitConn = getRabbitMQConnection();
          if (rabbitConn) {
            await rabbitConn.close();
            logger.info('RabbitMQ connection closed.');
          }
        } catch (e) {
          // RabbitMQ might not have been fully connected or already closed
        }

        logger.info('Graceful shutdown completed successfully. Exiting.');
        process.exit(0);
      } catch (err) {
        logger.error('Error during graceful shutdown:', err);
        process.exit(1);
      }
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  } catch (error) {
    logger.error('Initialization error during server bootstrap:', error);
    process.exit(1);
  }
};

startServer();
