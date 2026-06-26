const mongoose = require("mongoose");
const Product = require("../models/Product");
const { products } = require("../data/seedData");

// Check if database is connected
const isDBConnected = () => mongoose.connection.readyState === 1;

// @desc    Get all products (with filtering, sorting)
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    const { category, shape, gender, color, price, sort, search } = req.query;

    if (isDBConnected()) {
      // Build MongoDB query
      const query = {};

      if (search) {
        query.$or = [
          { name: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } }
        ];
      }

      // Category filters (supports array/multi-select)
      if (category) {
        const categories = Array.isArray(category) ? category : category.split(",");
        query.category = { $in: categories };
      }

      // Shape filters
      if (shape) {
        const shapes = Array.isArray(shape) ? shape : shape.split(",");
        query.shape = { $in: shapes };
      }

      // Gender filters
      if (gender) {
        const genders = Array.isArray(gender) ? gender : gender.split(",");
        query.gender = { $in: genders };
      }

      // Color filters (checks colors array matching color swatch name)
      if (color) {
        const colors = Array.isArray(color) ? color : color.split(",");
        // Match if color name contains any of requested color filters (regex case-insensitive)
        const colorRegexes = colors.map(col => new RegExp(col, "i"));
        query["colors.name"] = { $in: colorRegexes };
      }

      // Price filter range
      if (price) {
        const priceKeys = Array.isArray(price) ? price : price.split(",");
        const priceQueries = priceKeys.map((key) => {
          if (key === "under-1500") return { price: { $lt: 1500 } };
          if (key === "1500-2500") return { price: { $gte: 1500, $lte: 2500 } };
          if (key === "2500-3500") return { price: { $gte: 2500, $lte: 3500 } };
          if (key === "over-3500") return { price: { $gt: 3500 } };
          return {};
        });
        query.$or = priceQueries;
      }

      // Build Sorting
      let sortQuery = {};
      if (sort === "price-asc") {
        sortQuery = { price: 1 };
      } else if (sort === "price-desc") {
        sortQuery = { price: -1 };
      } else if (sort === "popular") {
        sortQuery = { rating: -1 };
      } else {
        // Default: newest arrivals (isNew: true first, or by timestamp desc)
        sortQuery = { isNew: -1, createdAt: -1 };
      }

      const dbProducts = await Product.find(query).sort(sortQuery);
      return res.status(200).json(dbProducts);
    } else {
      // MEMORY-BASED FALLBACK MOCK MODE
      let result = [...products];

      // Search Query
      if (search) {
        const searchLower = search.toLowerCase();
        result = result.filter(
          p => p.name.toLowerCase().includes(searchLower) || p.description.toLowerCase().includes(searchLower)
        );
      }

      // Categories
      if (category) {
        const categories = Array.isArray(category) ? category : category.split(",");
        result = result.filter(p => categories.includes(p.category));
      }

      // Shapes
      if (shape) {
        const shapes = Array.isArray(shape) ? shape : shape.split(",");
        result = result.filter(p => shapes.includes(p.shape));
      }

      // Genders
      if (gender) {
        const genders = Array.isArray(gender) ? gender : gender.split(",");
        result = result.filter(p => genders.includes(p.gender));
      }

      // Colors
      if (color) {
        const colors = Array.isArray(color) ? color : color.split(",");
        result = result.filter(p => {
          return p.colors.some(c =>
            colors.some(fc => c.name.toLowerCase().includes(fc.toLowerCase()))
          );
        });
      }

      // Prices
      if (price) {
        const priceKeys = Array.isArray(price) ? price : price.split(",");
        result = result.filter((p) => {
          return priceKeys.some((key) => {
            if (key === "under-1500") return p.price < 1500;
            if (key === "1500-2500") return p.price >= 1500 && p.price <= 2500;
            if (key === "2500-3500") return p.price >= 2500 && p.price <= 3500;
            if (key === "over-3500") return p.price > 3500;
            return true;
          });
        });
      }

      // Sort
      if (sort === "price-asc") {
        result.sort((a, b) => a.price - b.price);
      } else if (sort === "price-desc") {
        result.sort((a, b) => b.price - a.price);
      } else if (sort === "popular") {
        result.sort((a, b) => b.rating - a.rating);
      } else {
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      }

      return res.status(200).json(result);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Get single product by string id (e.g. wo-001) or MongoDB ObjectID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    if (isDBConnected()) {
      // Try string ID match first, then ObjectId query
      let product = await Product.findOne({ id: id });
      if (!product && mongoose.Types.ObjectId.isValid(id)) {
        product = await Product.findById(id);
      }

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      return res.status(200).json(product);
    } else {
      const product = products.find(p => p.id === id);
      if (!product) {
        return res.status(404).json({ message: "Product not found (Mock Mode)" });
      }
      return res.status(200).json(product);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Get featured products
// @route   GET /api/products/featured
// @access  Public
const getFeaturedProducts = async (req, res) => {
  try {
    if (isDBConnected()) {
      const dbProducts = await Product.find({ isFeatured: true });
      return res.status(200).json(dbProducts);
    } else {
      const featured = products.filter(p => p.isFeatured);
      return res.status(200).json(featured);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Create new product
// @route   POST /api/products
// @access  Private (Admin only)
const createProduct = async (req, res) => {
  try {
    const productData = req.body;
    
    // Simple validation
    if (!productData.name || !productData.price || !productData.category) {
      return res.status(400).json({ message: "Name, price, and category are required" });
    }

    // Auto-generate standard short id and code if not provided
    if (!productData.id) {
      productData.id = "wo-" + Math.floor(1000 + Math.random() * 9000);
    }
    if (!productData.code) {
      productData.code = "WO-" + productData.category.toUpperCase().slice(0, 3) + "-" + Math.floor(100 + Math.random() * 900);
    }

    if (isDBConnected()) {
      const newProduct = new Product(productData);
      await newProduct.save();
      return res.status(201).json(newProduct);
    } else {
      // Mock mode insert
      products.unshift(productData);
      console.log(`ℹ️ Mock Mode: Created product "${productData.name}"`);
      return res.status(201).json(productData);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private (Admin only)
const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (isDBConnected()) {
      let product = await Product.findOne({ id: id });
      if (!product && mongoose.Types.ObjectId.isValid(id)) {
        product = await Product.findById(id);
      }

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      // Update fields
      Object.assign(product, updateData);
      await product.save();
      return res.status(200).json(product);
    } else {
      // Mock mode update
      const index = products.findIndex(p => p.id === id);
      if (index === -1) {
        return res.status(404).json({ message: "Product not found (Mock Mode)" });
      }

      products[index] = { ...products[index], ...updateData };
      console.log(`ℹ️ Mock Mode: Updated product "${products[index].name}"`);
      return res.status(200).json(products[index]);
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private (Admin only)
const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (isDBConnected()) {
      let product = await Product.findOne({ id: id });
      if (!product && mongoose.Types.ObjectId.isValid(id)) {
        product = await Product.findById(id);
      }

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      await Product.deleteOne({ _id: product._id });
      return res.status(200).json({ message: "Product deleted successfully" });
    } else {
      // Mock mode delete
      const index = products.findIndex(p => p.id === id);
      if (index === -1) {
        return res.status(404).json({ message: "Product not found (Mock Mode)" });
      }

      const deleted = products.splice(index, 1);
      console.log(`ℹ️ Mock Mode: Deleted product "${deleted[0].name}"`);
      return res.status(200).json({ message: "Product deleted successfully (Mock Mode)" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductById,
  getFeaturedProducts,
  createProduct,
  updateProduct,
  deleteProduct
};
