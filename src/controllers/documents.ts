import type { Request, Response } from 'express';
import Document from '../models/document.js';
import { readFileSync } from 'fs';
import { PDFParse } from 'pdf-parse';
import { chunkText } from '../utils/chunk.js';
import Chunk from '../models/chunk.js';
import { createEmbedding } from '../utils/embeddings.js';

export const uploadDocument = async (req: Request, res: Response) => {
 if (!req.file) {
   res.status(400).send({
     success: false,
     data: null,
     error: { message: 'File is required' },
   });
   return;
 }

 const buffer = readFileSync(req.file.path);
 const parser = new PDFParse({ data: buffer });

 const { text } = await parser.getText();

 const title = req.body.title || req.file.originalname;

 const document = await Document.create({
   title,
   fileName: req.file.originalname,
   userId: req.user!.userId,
 });

 const chunks = chunkText(text);

 for (const chunk of chunks) {
 const embedding = await createEmbedding(chunk);
 

  await Chunk.create({
   documentId: document._id,
   text: chunk,
   embedding,
 });

}

 res.status(201).send({
   success: true,
   data: document,
   error: null,
 });
};

export const getDocuments = async (req: Request, res: Response): Promise<void> => {
    const documents = await Document.find({ userId: req.user!.userId });

res.status(200).json({
    success: true,
    data: documents,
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

export const deleteDocument = async(req: Request, res: Response): Promise<void> => {
  const deleteDoc = await Document.findOneAndDelete({ _id:
    req.params.id, userId:req.user!.userId
  });
   
  if(!deleteDoc) {
        res.status(404).json({
            success: false,
            data: null,
            error: {message: "document not found"}
        });
        return;
    }
  
  res.status(200).json({
        success: true,
        data: { deleteDoc },
        error: null,
    }); 
}
  