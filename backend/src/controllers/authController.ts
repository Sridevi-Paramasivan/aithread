import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';

export class AuthController {
  register = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    // Auth logic will be implemented in Milestone 2
    res.status(200).json({
      success: true,
      message: 'User registration endpoint scaffolding',
      data: {
        bodyReceived: req.body,
      },
    });
  });

  login = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    // Auth logic will be implemented in Milestone 2
    res.status(200).json({
      success: true,
      message: 'User login endpoint scaffolding',
      data: {
        bodyReceived: req.body,
      },
    });
  });

  profile = asyncHandler(async (req: Request, res: Response): Promise<void> => {
    res.status(200).json({
      success: true,
      data: {
        user: req.user,
      },
    });
  });
}
