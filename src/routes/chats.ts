import { Router } from 'express';
import { createChats, getChats, getChatsById, deleteChatById } from '../controllers/chats.js';
import { auth } from '../middleware/auth.js';
import { createMessage } from '../controllers/messages.js';

const chatsRouter = Router();

chatsRouter.use(auth);

chatsRouter.post('/', createChats);
chatsRouter.get('/', getChats);
chatsRouter.get('/:id', getChatsById);
chatsRouter.delete('/:id', deleteChatById);
chatsRouter.post('/:id/messages', createMessage);




export { chatsRouter };