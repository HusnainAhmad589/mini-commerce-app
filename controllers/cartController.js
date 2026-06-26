const db = require("../config/database");

class CartController {
  static async getCart(req, res) {
    try {
      const [items] = await db.query(`
        SELECT cart_items.*, products.title, products.price
        FROM cart_items
        JOIN products ON products.id = cart_items.product_id
      `);

      res.json(items);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async addToCart(req, res) {
    try {
      const { cart_id, product_id, quantity } = req.body;

      await db.query(
        "INSERT INTO cart_items(cart_id,product_id,quantity) VALUES(?,?,?)",
        [cart_id, product_id, quantity]
      );

      res.json({
        success: true,
        message: "Added to cart",
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
  static async removeFromCart(req, res) {
  try {
    const { id } = req.params;

    await db.query(
      "DELETE FROM cart_items WHERE id = ?",
      [id]
    );

    res.json({
      success: true,
      message: "Item removed"
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
}
}

module.exports = CartController;

