const express = require('express');
const router = express.Router();
const dbStore = require('../services/dbStore');

// GET /api/guides - List all guides
router.get('/', async (req, res) => {
  try {
    const guides = await dbStore.getAllGuides();
    res.json({
      success: true,
      count: guides.length,
      guides
    });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving EXIM guides.' });
  }
});

// GET /api/guides/:slug - Get single guide by slug
router.get('/:slug', async (req, res) => {
  try {
    const guide = await dbStore.getGuideBySlug(req.params.slug);
    if (!guide) {
      return res.status(404).json({ message: 'Guide not found.' });
    }
    res.json({
      success: true,
      guide
    });
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving guide.' });
  }
});

module.exports = router;
