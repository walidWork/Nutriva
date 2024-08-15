const mongoose = require('mongoose');

const SocialMediaSchema = new mongoose.Schema({
  facebook: {
    type: String,
    required: true,
  },
  instagram: {
    type: String,
    required: true,
  },
  tiktok: {
    type: String,
    required: true,
  }
}, { timestamps: true });

module.exports = mongoose.model('SocialMedia', SocialMediaSchema);
