import mongoose from "mongoose";

export const chunkSchema = new mongoose.Schema({
    documentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Document', required: true },
    text: {type: String, required: true},
    embedding: { type: [Number], required: true },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Chunk', chunkSchema);