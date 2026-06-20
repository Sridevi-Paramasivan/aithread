import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { UserPayload } from '../types/express';
import logger from '../logger/logger';

const jwtSecret = process.env.JWT_SECRET || 'supersecretkey';
const cacheTtl = parseInt(process.env.CACHE_TTL || '300', 10);

export class AuthService {
  async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }

  async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  generateToken(payload: UserPayload): string {
    try {
      return jwt.sign(payload, jwtSecret, { expiresIn: cacheTtl });
    } catch (error) {
      logger.error('Failed to sign JWT token:', error);
      throw new Error('Token generation failed');
    }
  }
}
