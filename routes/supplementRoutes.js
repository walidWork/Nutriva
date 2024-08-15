const express = require('express');
const multer = require('multer');
const path = require('path');
const Product = require('../models/supplementShema'); // Adjust the path if necessary

const router = express.Router();

// إعداد Multer لتحميل الملفات
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // تحديد مجلد التخزين بناءً على نوع الملف
        if (file.fieldname === 'featureImage') {
            cb(null, 'uploads/featureImages/');
        } else {
            cb(null, 'uploads/');
        }
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage }).any();

// إضافة منتج جديد
// إضافة منتج جديد
router.post('/', upload, async (req, res) => {
  try {
    // التحقق من وجود البيانات المطلوبة
    if (!req.body.id || !req.body.name || !req.body.details || !req.body.category) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const features = [];
    const featureImages = req.files.filter(file => file.fieldname === 'featureImage[]');
    if (req.body.featureTitle && req.body.featureText && featureImages.length > 0) {
      if (req.body.featureTitle.length !== req.body.featureText.length || req.body.featureTitle.length !== featureImages.length) {
        return res.status(400).json({ error: 'Inconsistent feature data' });
      }

      for (let i = 0; i < req.body.featureTitle.length; i++) {
        features.push({
          title: req.body.featureTitle[i],
          text: req.body.featureText[i],
          image: featureImages[i] ? featureImages[i].path : ''
        });
      }
    }

    const productData = {
      id: req.body.id,
      name: req.body.name,
      details: req.body.details,
      category: req.body.category,
      features: features,
      mainImage: req.files.find(file => file.fieldname === 'mainImage')?.path || '',
      secondaryImage: req.files.find(file => file.fieldname === 'secondaryImage')?.path || ''
    };

    // التحقق من وجود منتج بنفس الرقم المعرف (id) في قاعدة البيانات
    const existingProduct = await Product.findOne({ id: req.body.id });
    if (existingProduct) {
      return res.status(400).json({ error: 'Product with the same ID already exists' });
    }

    const product = new Product(productData);
    await product.save();
    res.status(201).json(product);
  } catch (error) {
    console.error('Error saving product:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

// استرجاع جميع المنتجات
router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// حذف منتج حسب الاسم
router.delete('/:name', async (req, res) => {
    try {
        const product = await Product.findOneAndDelete({ name: req.params.name });
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.json({ message: 'Product deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
// PUT update product by ID
router.put('/products/:id', async (req, res) => {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
          return res.status(404).json({ message: 'Product not found' });
      }

      // تحديث بيانات المنتج من البيانات المرسلة من النموذج
      product.id = req.body.id || product.id;
      product.name = req.body.name || product.name;
      product.details = req.body.details || product.details;
      product.category = req.body.category || product.category;

      if (req.files) {
          if (req.files.mainImage) {
              product.mainImage = req.files.mainImage[0].path;
          }
          if (req.files.secondaryImage) {
              product.secondaryImage = req.files.secondaryImage[0].path;
          }
      }

      product.features = req.body.featureTitle.map((title, index) => ({
          title: title,
          text: req.body.featureText[index],
          image: req.files && req.files.featureImage ? req.files.featureImage[index].path : undefined
      }));

      const updatedProduct = await product.save();
      res.json(updatedProduct);
  } catch (err) {
      res.status(400).json({ message: err.message });
  }
});

module.exports = router;
