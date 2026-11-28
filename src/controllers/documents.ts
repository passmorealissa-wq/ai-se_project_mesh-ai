import type { Request, Response } from 'express';

export const postDocuments = (req: Request, res: Response): void => {
    res.status(201).json({
      success: true,
      data: { documentId: "doc_001" },
      error: null,  
    });
}

export const getDocuments = (req: Request, res: Response): void => {
    res.status(200).json({
       success: true,
       data: [{ id: "doc_001", name: "Report.pdf" }],
       error: null,
    });
}

export const getDocumentById = (req: Request, res: Response): void => {
    const documentId = req.params.id;

    res.status(200).json({
      success: true,
      data: { documentId },
      error: null,  
    });
}

export const deleteDocument = (req: Request, res: Response): void => {
    res.status(204).end();
    
}