import mongoose, { Schema, Document } from 'mongoose';

export interface IGalleryImage extends Document {
  imageUrl: string;
  caption?: string;
  category?: string; // e.g., Events, Campus, Sports
  uploadDate: Date;
}

const GalleryImageSchema: Schema = new Schema({
  imageUrl: {
    type: String,
    required: true,
  },
  caption: {
    type: String,
    trim: true,
    required: false,
  },
  category: {
    type: String,
    trim: true,
    required: false,
  },
  uploadDate: {
    type: Date,
    default: Date.now,
  },
}, {
  timestamps: true
});

export default mongoose.model<IGalleryImage>('GalleryImage', GalleryImageSchema); 