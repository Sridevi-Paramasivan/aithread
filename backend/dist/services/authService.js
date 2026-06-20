"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const logger_1 = __importDefault(require("../logger/logger"));
const jwtSecret = process.env.JWT_SECRET || 'supersecretkey';
const cacheTtl = parseInt(process.env.CACHE_TTL || '300', 10);
class AuthService {
    async hashPassword(password) {
        const saltRounds = 10;
        return bcrypt_1.default.hash(password, saltRounds);
    }
    async comparePassword(password, hash) {
        return bcrypt_1.default.compare(password, hash);
    }
    generateToken(payload) {
        try {
            return jsonwebtoken_1.default.sign(payload, jwtSecret, { expiresIn: cacheTtl });
        }
        catch (error) {
            logger_1.default.error('Failed to sign JWT token:', error);
            throw new Error('Token generation failed');
        }
    }
}
exports.AuthService = AuthService;
