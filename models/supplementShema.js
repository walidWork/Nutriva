const mongoose = require('mongoose');

const featureSchema = new mongoose.Schema({
  title: {
    type: String,
  
  },
  text: {
    type: String,
  
  },
  image: {
    type: String,
  }
});

const productSchema = new mongoose.Schema({
  id: {
    type: Number,
    required: true,
    unique: true
  },
  name: {
    type: String,
  
  },
  details: {
    type: String,
 
  },
  category: {
    type: String,
   
  },
  mainImage: {
    type: String,
    
  },
  secondaryImage: String,
  price: {
    type: Number,
  },
  features: {
    type: [featureSchema],
 
  }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
