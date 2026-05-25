import express, { Request, Response } from 'express';
import Announcement from '../models/Announcement';

const router = express.Router();

// @route   GET api/announcements
// @desc    Get all active announcements, sorted by date descending
// @access  Public
router.get('/', async (req: Request, res: Response) => {
  try {
    // Only fetch active announcements for public view
    const announcements = await Announcement.find({ isActive: true }).sort({ date: -1 });
    res.json(announcements);
  } catch (err: any) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// --- Add GET (all for admin), POST, PUT, DELETE routes later --- 

export default router; 