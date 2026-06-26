const db = require('../config/database');

class ProductService {
  // Get all products with optional filtering
  static async getAllProducts(categoryId = null, limit = 100, offset = 0) {
    try {
      let query = `
        SELECT 
          p.id, p.title, p.description, p.price, p.category_id, 
          p.stock, p.image_url, c.name as category_name,
          p.created_at
        FROM products p
        JOIN categories c ON p.category_id = c.id
      `;
      let params = [];

      if (categoryId) {
        query += ' WHERE p.category_id = ?';
        params.push(categoryId);
      }

      query += ' ORDER BY p.created_at DESC LIMIT ? OFFSET ?';
      params.push(limit, offset);

      const [products] = await db.pool.execute(query, params);
      return products;
    } catch (error) {
      throw error;
    }
  }

  // Get single product by ID
  static async getProductById(productId) {
    try {
      const [products] = await db.pool.execute(
        `SELECT 
          p.id, p.title, p.description, p.price, p.category_id, 
          p.stock, p.image_url, c.name as category_name,
          p.created_at
        FROM products p
        JOIN categories c ON p.category_id = c.id
        WHERE p.id = ?`,
        [productId]
      );

      if (products.length === 0) {
        throw new Error('Product not found');
      }

      return products[0];
    } catch (error) {
      throw error;
    }
  }

  // Create new product
  static async createProduct(title, description, price, categoryId, stock, imageUrl) {
    try {
      // Validate category exists
      const [category] = await db.pool.execute(
        'SELECT id FROM categories WHERE id = ?',
        [categoryId]
      );

      if (category.length === 0) {
        throw new Error('Category not found');
      }

      // Insert product
      const [result] = await db.pool.execute(
        `INSERT INTO products (title, description, price, category_id, stock, image_url) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [title, description, price, categoryId, stock, imageUrl]
      );

      return {
        id: result.insertId,
        title,
        description,
        price,
        categoryId,
        stock,
        imageUrl
      };
    } catch (error) {
      throw error;
    }
  }

  // Update product
  static async updateProduct(productId, title, description, price, categoryId, stock, imageUrl) {
    try {
      // Check if product exists
      const [products] = await db.pool.execute(
        'SELECT id FROM products WHERE id = ?',
        [productId]
      );

      if (products.length === 0) {
        throw new Error('Product not found');
      }

      // Validate category if provided
      if (categoryId) {
        const [category] = await db.pool.execute(
          'SELECT id FROM categories WHERE id = ?',
          [categoryId]
        );

        if (category.length === 0) {
          throw new Error('Category not found');
        }
      }

      // Update product
      const [result] = await db.pool.execute(
        `UPDATE products 
         SET title = ?, description = ?, price = ?, category_id = ?, stock = ?, image_url = ?
         WHERE id = ?`,
        [title, description, price, categoryId, stock, imageUrl, productId]
      );

      if (result.affectedRows === 0) {
        throw new Error('Failed to update product');
      }

      return { id: productId, title, description, price, categoryId, stock, imageUrl };
    } catch (error) {
      throw error;
    }
  }

  // Delete product
  static async deleteProduct(productId) {
    try {
      const [result] = await db.pool.execute(
        'DELETE FROM products WHERE id = ?',
        [productId]
      );

      if (result.affectedRows === 0) {
        throw new Error('Product not found');
      }

      return { message: 'Product deleted successfully' };
    } catch (error) {
      throw error;
    }
  }

  // Get all categories
  static async getAllCategories() {
    try {
      const [categories] = await db.pool.execute(
        'SELECT id, name, description FROM categories ORDER BY name ASC'
      );

      return categories;
    } catch (error) {
      throw error;
    }
  }

  // Search products
  static async searchProducts(query) {
    try {
      const searchTerm = `%${query}%`;
      const [products] = await db.pool.execute(
        `SELECT 
          p.id, p.title, p.description, p.price, p.category_id, 
          p.stock, p.image_url, c.name as category_name,
          p.created_at
        FROM products p
        JOIN categories c ON p.category_id = c.id
        WHERE p.title LIKE ? OR p.description LIKE ? OR c.name LIKE ?
        ORDER BY p.created_at DESC`,
        [searchTerm, searchTerm, searchTerm]
      );

      return products;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = ProductService;