import mongoose, { Schema, Document } from 'mongoose';

export interface INewsItem extends Document {
  title: string;
  content: string;
  imageUrl?: string; // Optional image URL
  date: Date;
  category?: string; // Optional category (e.g., Academics, Sports)
}

const NewsItemSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  imageUrl: {
    type: String,
    required: false, // Or true if an image is always required
  },
  date: {
    type: Date,
    default: Date.now,
  },
  category: {
    type: String,
    trim: true,
    required: false,
  },
}, {
  timestamps: true
});

export default mongoose.model<INewsItem>('NewsItem', NewsItemSchema); 