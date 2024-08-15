// models/Testimonial.js
const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
    name: { type: String, required: true , unique: true},
    beforeImage: { type: String, required: true },
    afterImage: { type: String, required: true },
    beforeText: { type: String, required: true },
    afterText: { type: String, required: true },
    quote: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', testimonialSchema);
