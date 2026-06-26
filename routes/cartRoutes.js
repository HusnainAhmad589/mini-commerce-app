const express = require("express");
const router = express.Router();

const CartController = require("../controllers/cartController");

router.get("/cart", CartController.getCart);
router.post("/cart", CartController.addToCart);
router.delete("/cart/:id", CartController.removeFromCart);

module.exports = router;