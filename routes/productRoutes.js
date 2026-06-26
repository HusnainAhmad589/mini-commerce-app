const express = require("express");
const router = express.Router();

const ProductController = require("../controllers/productController");

router.get("/products", ProductController.getAllProducts);
router.post("/products", ProductController.createProduct);

module.exports = router;

console.log(ProductController);