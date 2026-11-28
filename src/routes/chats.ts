import { Router } from 'express';
import { postChats, getChats, getChatsById, deleteChatById, postChatMessages } from '../controllers/chats.js';

const chatsRouter = Router();

chatsRouter.post('/', postChats);
chatsRouter.get('/', getChats);
chatsRouter.get('/:id', getChatsById);
chatsRouter.delete('/:id', deleteChatById);
chatsRouter.post('/:id/messages', postChatMessages);



export { chatsRouter };