import mongoose, { Schema, Document } from 'mongoose';

export interface IContentBlock extends Document {
  identifier: string; // Unique key for the content (e.g., 'about_page_intro', 'principal_message')
  content: string;    // The actual HTML or Markdown content
  page: string;       // The page this content belongs to (e.g., 'about', 'home')
}

const ContentBlockSchema: Schema = new Schema({
  identifier: {
    type: String,
    required: true,
    unique: true, // Ensure identifiers are unique
    trim: true,
    index: true, // Index for faster lookups
  },
  content: {
    type: String,
    required: true,
  },
  page: {
    type: String,
    required: true,
    trim: true,
    index: true,
  },
}, {
  timestamps: true
});

export default mongoose.model<IContentBlock>('ContentBlock', ContentBlockSchema); 