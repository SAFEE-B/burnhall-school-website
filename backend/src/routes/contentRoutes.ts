import express from 'express';
import ContentBlock from '../models/ContentBlock';

const router = express.Router();

// @route   GET api/content/block/:identifier
// @desc    Get a specific content block by its identifier
// @access  Public
router.get('/block/:identifier', async (req, res) => {
  try {
    const contentBlock = await ContentBlock.findOne({ identifier: req.params.identifier });
    if (!contentBlock) {
      return res.status(404).json({ msg: 'Content block not found' });
    }
    res.json(contentBlock);
  } catch (err: any) {
    console.error(err.message);
    if (err.kind === 'ObjectId') { 
        return res.status(404).json({ msg: 'Content block not found (invalid format)' });
    }
    return res.status(500).send('Server Error');
  }
});

// @route   GET api/content/page/:pageName
// @desc    Get all content blocks for a specific page
// @access  Public
router.get('/page/:pageName', async (req, res) => {
  try {
    const contentBlocks = await ContentBlock.find({ page: req.params.pageName });
    
    if (!contentBlocks || contentBlocks.length === 0) {
        return res.json({}); // Return empty object if no content found
    }

    const pageContent = contentBlocks.reduce((acc, block) => {
      if (block && block.identifier) { 
        acc[block.identifier] = block.content;
      }
      return acc;
    }, {} as Record<string, string>); 

    res.json(pageContent);
  } catch (err: any) {
    console.error(err.message);
    return res.status(500).send('Server Error');
  }
});

// --- Add POST, PUT (for creating/updating blocks) routes later for admin --- 

export default router; 