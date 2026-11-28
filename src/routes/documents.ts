import { Router } from 'express';
import { getDocuments, postDocuments } from '../controllers/documents.js';

const documentsRouter = Router();

documentsRouter.get('/', getDocuments);

documentsRouter.post('/', postDocuments);

export { documentsRouter };