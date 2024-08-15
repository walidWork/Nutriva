const express = require('express');
const router = express.Router();
const SocialMedia = require('../models/SocialMedia');

// POST route to add social media links
router.post('/', async (req, res) => {
  try {
    const { facebook, instagram, tiktok } = req.body;

    // Debugging output
    console.log('Request body:', req.body);

    if (!facebook || !instagram || !tiktok) {
      return res.status(400).send({ error: 'All fields are required' });
    }

    const socialMedia = new SocialMedia({ facebook, instagram, tiktok });
    await socialMedia.save();
    res.status(201).send({ message: 'Social media links saved', socialMedia });
  } catch (error) {
    console.error('Error:', error);
    res.status(400).send({ error: error.message });
  }
});

// GET route to fetch all social media links (optional)
router.get('/', async (req, res) => {
  try {
    const socialMediaLinks = await SocialMedia.find();
    res.status(200).send(socialMediaLinks);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});
// DELETE route to delete a social media link by ID
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deletedSocialMedia = await SocialMedia.findByIdAndDelete(id);
        if (!deletedSocialMedia) {
            return res.status(404).send({ error: 'Social media link not found' });
        }
        res.status(200).send({ message: 'Social media link deleted successfully' });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});
module.exports = router;
