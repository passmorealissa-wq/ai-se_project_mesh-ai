import type { Request, Response } from 'express';

export const postQuery = (req: Request, res: Response): void => {
    res.status(200).json({
      success: true,
      data: { answer: "Stub answer" },
      error: null,  
    });
}