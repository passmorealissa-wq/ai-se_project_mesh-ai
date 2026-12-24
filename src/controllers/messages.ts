import type { Request, Response } from 'express';
import Chat from '../models/chat.js';
import Message from '../models/message.js';
import Document from '../models/document.js';
import Chunk from '../models/chunk.js';
import { createEmbedding } from '../utils/embeddings.js';
import { rankBySimilarity } from '../utils/vector-search.js';
import { buildContext, getClient, LLM_MODEL } from '../utils/openai-client.js';


export const createMessage = async (req: Request, res: Response): Promise<void> => {
  const { question } = req.body;
  const chatId = req.params.id;
  const userId = req.user!.userId;

  // TODO - validate that question is present (400 if not)
  if (!question) {
    res.status(400).json({
        success: false,
        data: null,
        error: { message: "Question is required" },
    });
    return;
  }

  // TODO - find the chat by _id and userId; send a 404 if not found
  const chat = await Chat.findOne({ _id: chatId, userId });

  if (!chat) {
    res.status(404).json({
        success: false,
        data: null,
        error: { message: "Chat not found" },
    });
    return;
  }
  // RAG pipeline — same as queryDocuments
  
  const userDocs = await Document.find({ userId }, '_id');
  const docIds = userDocs.map((d) => d._id);
  const chunkRecords = await Chunk.find({ documentId: { $in: docIds } });
  const chunks = chunkRecords.map((c) => ({
    id: String(c._id),
    documentId: String(c.documentId),
    text: c.text,
    embedding: c.embedding,
  }));
  const queryEmbedding = await createEmbedding(question);
  const ranked = rankBySimilarity(queryEmbedding, chunks, 5);
  const context = buildContext(ranked);

  // TODO - call the LLM and extract the answer string (same as queryDocuments)
  const completion = await getClient().chat.completions.create({
    model: LLM_MODEL,
    messages : [
       {
        role: "system",
        content: `Answer the user's question using this context:\n\n${context}`,
       },
       { role: "user", content: question }, 
    ],
  });
  const answer = completion.choices[0]?.message?.content ?? "";

  // TODO - save the question as a role: 'user' message linked to chatId
  const userMessage = await Message.create({
    chatId: chat._id,
    role: "user",
    content: question,
  });
  
  // TODO - save the answer as an role: 'assistant' message linked to chatId
  const assistantMessage = await Message.create({
    chatId: chat._id,
    role: "assistant",
    content: answer,
  });

  // TODO - return both messages as an array with a 201
  res.status(201).json({
    success: true,
    data: [userMessage, assistantMessage],
    error: null,
  });
};
