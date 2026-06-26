const express = require("express");
const router = express.Router();

const OrderController = require("../controllers/orderController");

router.post("/orders", OrderController.createOrder);
router.get("/orders", OrderController.getAllOrders);

module.exports = router;

console.log(OrderController);