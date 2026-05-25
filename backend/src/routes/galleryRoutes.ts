import express, { Request, Response } from 'express';
import GalleryImage from '../models/GalleryImage';

const router = express.Router();

// @route   GET api/gallery
// @desc    Get all gallery images, sorted by upload date descending
// @access  Public
router.get('/', async (req: Request, res: Response) => {
  try {
    const images = await GalleryImage.find().sort({ uploadDate: -1 });
    res.json(images);
  } catch (err: any) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// --- Add POST, DELETE routes later for admin --- 

export default router; 