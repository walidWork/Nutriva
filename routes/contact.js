const express = require('express');
const router = express.Router();
const Contact = require('../models/contact');

// إنشاء رسالة اتصال جديدة
router.post('/', async (req, res) => {
    try {
        const newContact = new Contact({
            name: req.body.name,
            email: req.body.email,
            message: req.body.message,
        });
        await newContact.save();
        res.status(201).json(newContact);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// جلب جميع رسائل الاتصال
router.get('/', async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 }); // ترتيب الرسائل حسب التاريخ من الأحدث للأقدم
        res.json(contacts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// حذف رسالة اتصال
router.delete('/:name', async (req, res) => {
    try {
        const deletedMessage = await Contact.findOneAndDelete({ name: req.params.name });
        if (!deletedMessage) {
            return res.status(404).send('Message not found');
        }
        res.json(deletedMessage);
    } catch (err) {
        res.status(500).send(err);
    }
});

module.exports = router;
