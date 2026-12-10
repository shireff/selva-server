import mongoose from "mongoose";
import { validationResult } from "express-validator";
import CartItem from "../modals/cartItemModel.js";
import Product from "../modals/productModel.js";

// Get all products
export const getProducts = async (req, res) => {
  try {
    const { category, brand, search } = req.query;

    let query = {};

    if (category && category !== "all") {
      query.category = category;
    }

    if (brand && brand !== "all") {
      query.brand = brand;
    }

    if (search) {
      const searchTerm = search.toLowerCase();
      query.$or = [
        { name: { $regex: searchTerm, $options: "i" } },
        { description: { $regex: searchTerm, $options: "i" } },
        { tags: { $in: [searchTerm] } },
      ];
    }

    const products = await Product.find(query);

    res.json({ products });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const addProduct = async (req, res) => {
  try {
    // Validate request body
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    let imageUrl = "";
    if (req.file && req.file.path) {
      imageUrl = req.file.path;
    }

    const newProduct = new Product({
      ...req.body,
      image: imageUrl,
    });

    await newProduct.save();

    res.status(201).json({
      message: "Product added successfully",
      product: newProduct,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      price,
      category,
      brand,
      stockQuantity,
      discountPrice,
      images,
      tags,
      isNew,
      isFeatured,
    } = req.body;

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    let imageUrl = product.image;
    if (req.file && req.file.path) {
      imageUrl = req.file.path;
    } else if (typeof req.body.image === "string" && req.body.image.trim()) {
      // Allow pointing at an existing image URL without uploading a new file
      imageUrl = req.body.image.trim();
    }

    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price || product.price;
    product.category = category || product.category;
    product.brand = brand || product.brand;
    product.stockQuantity = stockQuantity || product.stockQuantity;
    product.discountPrice = discountPrice || product.discountPrice;
    product.tags = tags || product.tags;
    product.isNew = isNew !== undefined ? isNew : product.isNew;
    product.isFeatured =
      isFeatured !== undefined ? isFeatured : product.isFeatured;
    product.image = imageUrl;
    await product.save();

    res.json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.log("Error updating product", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Cart and wishlist are guest-scoped: the shop has no working login flow yet, so
// the browser keeps a stable 24-hex id in localStorage and sends it in x-cart-id.
const GUEST_USER_ID = "000000000000000000000001";

const cartUserId = (req) => {
  const fromRequest =
    req.get("x-cart-id") || req.body?.cartId || req.query?.cartId;
  return mongoose.isValidObjectId(fromRequest) ? String(fromRequest) : GUEST_USER_ID;
};

const toCartProduct = (product) => ({
  id: String(product._id),
  name: product.name,
  price: product.price,
  discountPrice: product.discountPrice,
  image: product.image,
  images: product.image ? [product.image] : [],
  category: product.category,
  brand: product.brand,
  inStock: product.inStock,
  stockQuantity: product.stockQuantity,
});

// Add item to cart
export const addToCart = async (req, res) => {
  try {
    const { productId } = req.body ?? {};
    const quantity = Math.max(1, Number(req.body?.quantity) || 1);

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({ message: "A valid productId is required" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const userId = cartUserId(req);
    const existing = await CartItem.findOne({ productId, userId });
    const cartItem = existing
      ? await CartItem.findByIdAndUpdate(
          existing._id,
          { quantity: existing.quantity + quantity },
          { new: true }
        )
      : await CartItem.create({ productId, quantity, userId });

    res.status(201).json({ message: "Item added to cart", cartItem });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Get all cart items with product details
export const getCartItems = async (req, res) => {
  try {
    const cartItems = await CartItem.find({ userId: cartUserId(req) }).populate(
      "productId"
    );

    const cart = cartItems
      .filter((item) => item.productId)
      .map((item) => ({
        productId: String(item.productId._id),
        quantity: item.quantity,
        product: toCartProduct(item.productId),
      }));

    res.json({ cart });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Set the quantity of one cart item (0 removes it)
export const setCartQuantity = async (req, res) => {
  try {
    const { productId } = req.params;
    const quantity = Number(req.body?.quantity);

    if (!Number.isFinite(quantity) || quantity < 0) {
      return res.status(400).json({ message: "A quantity of 0 or more is required" });
    }

    const userId = cartUserId(req);
    if (quantity === 0) {
      await CartItem.findOneAndDelete({ productId, userId });
      return res.json({ message: "Item removed from cart" });
    }

    const cartItem = await CartItem.findOneAndUpdate(
      { productId, userId },
      { quantity: Math.floor(quantity) },
      { new: true }
    );

    if (!cartItem) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    res.json({ message: "Cart updated", cartItem });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Remove item from cart
export const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;

    const cartItem = await CartItem.findOneAndDelete({
      productId,
      userId: cartUserId(req),
    });

    if (!cartItem) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    res.json({ message: "Item removed from cart" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Wishlist model lives here because the app has no separate wishlist module yet.
const wishlistSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
    userId: { type: String, required: true },
  },
  { timestamps: true }
);
wishlistSchema.index({ productId: 1, userId: 1 }, { unique: true });
const WishlistItem =
  mongoose.models.WishlistItem || mongoose.model("WishlistItem", wishlistSchema);

// Toggle wishlist item
export const toggleWishlist = async (req, res) => {
  try {
    const { productId } = req.body ?? {};

    if (!mongoose.isValidObjectId(productId)) {
      return res.status(400).json({ message: "A valid productId is required" });
    }

    const userId = cartUserId(req);
    const existing = await WishlistItem.findOne({ productId, userId });

    if (existing) {
      await WishlistItem.deleteOne({ _id: existing._id });
      return res.json({ productId, isInWishlist: false });
    }

    await WishlistItem.create({ productId, userId });
    res.json({ productId, isInWishlist: true });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
