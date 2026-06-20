import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import prisma from '../config/db';
import redisClient from '../cache/redis';
import { getChannel } from '../queue/rabbitmq';
import logger from '../logger/logger';

export const getHealth = asyncHandler(async (_req: Request, res: Response): Promise<void> => {
  let dbStatus = 'Disconnected';
  let redisStatus = 'Disconnected';
  let rabbitStatus = 'Disconnected';

  // Check database
  try {
    await prisma.$queryRaw`SELECT 1`;
    dbStatus = 'Connected';
  } catch (error) {
    logger.error('Healthcheck - PostgreSQL connection failed:', error);
  }

  // Check Redis
  try {
    if (redisClient.isOpen) {
      await redisClient.ping();
      redisStatus = 'Connected';
    }
  } catch (error) {
    logger.error('Healthcheck - Redis ping failed:', error);
  }

  // Check RabbitMQ
  try {
    const channel = getChannel();
    if (channel) {
      rabbitStatus = 'Connected';
    }
  } catch (error) {
    logger.error('Healthcheck - RabbitMQ channel missing:', error);
  }

  const isAllConnected =
    dbStatus === 'Connected' &&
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
