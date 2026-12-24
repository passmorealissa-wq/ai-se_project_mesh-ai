import { Router } from 'express';
import { authRouter } from './auth.js';
import { documentsRouter } from './documents.js';
import { queryRouter } from './query.js';
import { chatsRouter } from './chats.js';
import { auth } from '../middleware/auth.js';

const router = Router();


router.use('/auth', authRouter);

router.use('/documents', documentsRouter);

router.use('/query', queryRouter);

router.use('/chats', chatsRouter);

export default router;