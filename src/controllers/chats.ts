import type { Request, Response } from 'express';

export const postChats = (req: Request, res: Response): void => {
    res.status(201).json({
      success: true,
      data: { chatId: "chat 001" },
      error: null,  
    });
}

export const getChats = (req: Request, res: Response): void => {
    res.status(200).json({
      success: true,
      data: [{ chatId: "chat 001" }],
      error: null,  
    });
}

export const getChatsById = (req: Request, res: Response): void => {
    const chatId = req.params.id;

    res.status(200).json({
      success: true,
      data: { chatId },
      error: null,  
    });
}

export const deleteChatById = (req: Request, res: Response): void => {
    const chatId = req.params.id;


    res.status(204).end();
    
}

export const postChatMessages = (req: Request, res: Response): void => {
    const chatId = req.params.id;
    const message = req.body.message;

    res.status(201).json({ 
        success: true,
        data: { message: "Stub reply" },
        error: null,
    });
}