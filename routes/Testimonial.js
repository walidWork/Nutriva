const express = require('express');
const router = express.Router();
const Testimonial = require('../models/Testimonial');

// إضافة شهادة جديدة
router.post('/', async (req, res) => {
    try {
        const newTestimonial = new Testimonial({
            name: req.body.name,
            beforeImage: req.body.beforeImage,
            afterImage: req.body.afterImage,
            beforeText: req.body.beforeText,
            afterText: req.body.afterText,
            quote: req.body.quote
        });
        await newTestimonial.save();
        res.status(201).json(newTestimonial);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// جلب جميع الشهادات
router.get('/', async (req, res) => {
    try {
        const testimonials = await Testimonial.find().sort({ createdAt: -1 });
        res.json(testimonials);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// حذف شهادة بالاسم
router.delete('/:name', async (req, res) => {
    try {
        const name = req.params.name;
        const result = await Testimonial.findOneAndDelete({ name: name });
        if (result) {
            res.json({ message: 'Testimonial deleted successfully!' });
        } else {
            res.status(404).json({ message: 'Testimonial not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
