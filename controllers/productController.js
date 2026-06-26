const db = require("../config/database");

class ProductController {
  static async getAllProducts(req, res) {
    try {
      const [products] = await db.query("SELECT * FROM products");
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async createProduct(req, res) {
    try {
      const { title, description, price, category_id } = req.body;

      const [result] = await db.query(
        "INSERT INTO products(title,description,price,category_id) VALUES(?,?,?,?)",
        [title, description, price, category_id]
      );

      res.json({
        success: true,
        id: result.insertId,
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = ProductController;