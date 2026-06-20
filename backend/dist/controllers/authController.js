"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
class AuthController {
    register = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
        // Auth logic will be implemented in Milestone 2
        res.status(200).json({
            success: true,
            message: 'User registration endpoint scaffolding',
            data: {
                bodyReceived: req.body,
            },
        });
    });
    login = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
        // Auth logic will be implemented in Milestone 2
        res.status(200).json({
            success: true,
            message: 'User login endpoint scaffolding',
            data: {
                bodyReceived: req.body,
            },
        });
    });
    profile = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
        res.status(200).json({
            success: true,
            data: {
                user: req.user,
            },
        });
    });
}
exports.AuthController = AuthController;
