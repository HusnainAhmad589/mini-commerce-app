const db = require("../config/database");

class OrderController {
  static async createOrder(req, res) {
    try {
      const { user_id, total_amount } = req.body;

      const [result] = await db.query(
        "INSERT INTO orders(user_id,total_amount) VALUES(?,?)",
        [user_id, total_amount]
      );

      res.json({
        success: true,
        orderId: result.insertId,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getAllOrders(req, res) {
    try {
      const [orders] = await db.query(
        "SELECT * FROM orders ORDER BY id DESC"
      );

      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = OrderController;