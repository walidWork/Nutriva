const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const TeamMember = require('../models/GroupMember');

// إعداد multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'images/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// Endpoint to add a team member
router.post('/', upload.single('image'), async (req, res) => {
    try {
        const { name, position, bio } = req.body;
        const image = req.file.filename;
        const newMember = new TeamMember({ name, position, bio, image });
        await newMember.save();
        res.status(201).json(newMember);
    } catch (error) {
        res.status(500).send({ error: 'Failed to add team member.' });
    }
});

// Endpoint to get all team members
router.get('/', async (req, res) => {
    try {
        const teamMembers = await TeamMember.find();
        res.status(200).json(teamMembers);
    } catch (error) {
        res.status(500).send({ error: 'Failed to fetch team members.' });
    }
});

// Endpoint to delete a team member by ID
router.delete('/:id', async (req, res) => {
    try {
        const deletedMember = await TeamMember.findByIdAndDelete(req.params.id);
        if (!deletedMember) {
            return res.status(404).json({ error: 'Team member not found' });
        }
        res.json({ message: 'Team member deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to delete team member' });
    }
});

module.exports = router;
