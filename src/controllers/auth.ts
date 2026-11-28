import type { Request, Response } from 'express';

export const getCurrentUser = (req: Request, res: Response): void => {
  res.status(200).json({
    success: true,
    data: {
      id: "user_001",
      username: "demo_user",
      email: "demo@example.com",
    },
    error: null
  });
};

export const postRegister = (req: Request, res: Response): void => {
  res.status(201).json({
    success: true,
    data: {
      id: "user_001",
      username: "demo_user",
      email: "demo@example.com",
    },
    error: null
  });
};

export const postLogin = (req: Request, res: Response): void => {
  res.status(200).json({
    success: true,
    data: {
      id: "user_001",
      username: "demo_user",
      email: "demo@example.com",
    },
    error: null
  });
};