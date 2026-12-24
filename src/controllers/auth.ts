import type { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import User from '../models/user.js';
import jwt from 'jsonwebtoken';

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

export const postRegister = async (req: Request, res: Response): Promise<void> => {
  const { email, password, name } = req.body;

  if (!email || !password || !name) {
    res.status(400).json({
      success: false, 
      data: null,
      error: { message: "email, password, and name are required" }
    })
    return;
  }

  if (password.length < 8) {
    res.status(400).json({
      success: false,
      data: null,
      error: { message: "Password must be at least 8 characters long" }
    })
    return;
  }

    const existingUser = await User.findOne({ email });

      if (existingUser) {
        res.status(409).json({
          success: false,
          data: null,
          error: { message: "Email already in use"},
        });
        return;
      }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
  email,
  password: hashedPassword,
  name,
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { password: _password, ...userData } = user.toObject();
    

  res.status(201).json({
    success: true,
    data: { ...userData, userId: user._id },
    error: null
  }); 
};

export const postLogin = async (req: Request, res: Response): Promise<void> => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({
      success: false,
      data: null,
      error: { message: "email and password are required" }
    });
    return;
  }

  const user = await User.findOne({ email });

  if (!user) {
    res.status(401).json({
      success: false,
      data: null,
      error: { message: "Invalid email or password" }
    });
    return;
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    res.status(401).json({
      success: false,
      data: null,
      error: { message: "Invalid email or password" }
    });
    return;
  }

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET!, { expiresIn: '7d' });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password: _password, ...userData } = user.toObject();    


  res.status(200).json({
    success: true,
    data: { token, 
    user: { userId: user._id,
            email: user.email,
            name: user.name
      }
    },
    error: null
  });
};