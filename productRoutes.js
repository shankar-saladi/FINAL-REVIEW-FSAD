const express = require("express");
const router = express.Router();
const { getProducts, getProductById, createProduct, updateProduct, deleteProduct, getByCategory, verifyProduct, getMyProducts } = require("../controllers/productController");
const { protect, protectMinimal, artisanOnly, verifierOnly } = require("../middleware/auth");
const { productValidation } = require("../utils/validators");

// GET /api/products
// Optional req.user via protectMinimal (to allow buyers to see only approved, but verifiers to see all)
router.get("/", protectMinimal, getProducts);

// GET /api/products/my-products (Artisan only)
router.get("/my-products", protect, artisanOnly, getMyProducts);



// GET /api/products/category/:category
router.get("/category/:category", getByCategory);

// GET /api/products/:id
router.get("/:id", getProductById);

// POST /api/products (Artisan only)
router.post("/", protect, artisanOnly, productValidation, createProduct);

// PUT /api/products/:id/verify (Admin/Marketing only)
router.put("/:id/verify", protect, verifierOnly, verifyProduct);

// PUT /api/products/:id (Artisan only)
router.put("/:id", protect, artisanOnly, updateProduct);

// DELETE /api/products/:id (Artisan only)
router.delete("/:id", protect, artisanOnly, deleteProduct);

module.exports = router;

