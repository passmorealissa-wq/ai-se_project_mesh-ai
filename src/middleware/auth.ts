import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export const auth = (req: Request, res: Response, next: NextFunction) => {
  const authorization = req.get("Authorization");

  if (!authorization?.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      data: null,
      error: { message: "Authorized token required" },
    });
  }

  const token = authorization.split(" ")[1];
    if (!token) {
      return res.status(401).json({
        success: false,
        data: null,
        error: { message: "No token provided" },
      });
    }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as unknown as {
      userId: string;
    };

    req.user = payload;
    return next();
  } catch {
    return res.status(401).json({
      success: false,
      data: null,
      error: { message: "Invalid or expired token" },
    });
  }
};