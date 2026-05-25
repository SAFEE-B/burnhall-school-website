import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import newsRoutes from './routes/newsRoutes';
import announcementRoutes from './routes/announcementRoutes';
import galleryRoutes from './routes/galleryRoutes';
import contentRoutes from './routes/contentRoutes';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 5001;

// Middleware
app.use(cors()); // Enable CORS for all origins (adjust in production!)
app.use(express.json()); // Parse JSON bodies

// Basic Route
app.get('/', (req: Request, res: Response) => {
  res.send('Burn Hall Backend API Running!');
});

// Define API Routes
app.use('/api/news', newsRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/content', contentRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI || '')
  .then(() => {
    console.log('MongoDB Connected');
    app.listen(port, () => {
      console.log(`[server]: Server is running at http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
    process.exit(1); // Exit if DB connection fails
  });

// --- Define API Routes Below --- 
// Example: app.use('/api/news', newsRoutes); 