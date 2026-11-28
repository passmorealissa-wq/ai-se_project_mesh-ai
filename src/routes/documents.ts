import { Router } from 'express';
import { getDocuments, postDocuments, getDocumentById, deleteDocument } from '../controllers/documents.js';

const documentsRouter = Router();

documentsRouter.get('/', getDocuments);

documentsRouter.post('/', postDocuments);

documentsRouter.get('/:id', getDocumentById);

documentsRouter.delete('/:id', deleteDocument);

export { documentsRouter };