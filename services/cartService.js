const db = require('../config/database');

class CartService {
  // Get cart items for user
  static async getCart(userId) {
    try {
      const [cartItems] = await db.pool.execute(
        `SELECT 
          c.id as cart_id, c.quantity,
          p.id as product_id, p.title, p.price, p.image_url, p.stock,
          (p.price * c.quantity) as subtotal
        FROM cart c
        JOIN products p ON c.product_id = p.id
        WHERE c.user_id = ?
        ORDER BY c.created_at DESC`,
        [userId]
      );

      // Calculate total
      const total = cartItems.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);

      return {
        items: cartItems,
        total: parseFloat(total.toFixed(2)),
        itemCount: cartItems.length
      };
    } catch (error) {
      throw error;
    }
  }

  // Add item to cart
  static async addToCart(userId, productId, quantity = 1) {
    try {
      // Check if product exists and has stock
      const [products] = await db.pool.execute(
        'SELECT id, stock, price FROM products WHERE id = ?',
        [productId]
      );

      if (products.length === 0) {
        throw new Error('Product not found');
      }

      if (products[0].stock < quantity) {
        throw new Error('Insufficient stock available');
      }

      // Check if item already in cart
      const [existingItem] = await db.pool.execute(
        'SELECT id, quantity FROM cart WHERE user_id = ? AND product_id = ?',
        [userId, productId]
      );

      if (existingItem.length > 0) {
        // Update quantity
        const newQuantity = existingItem[0].quantity + quantity;

        if (products[0].stock < newQuantity) {
          throw new Error('Insufficient stock available for requested quantity');
        }

        await db.pool.execute(
          'UPDATE cart SET quantity = ? WHERE id = ?',
          [newQuantity, existingItem[0].id]
        );

        return { message: 'Cart item updated', quantity: newQuantity };
      } else {
        // Insert new cart item
        const [result] = await db.pool.execute(
          'INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)',
          [userId, productId, quantity]
        );

        return { 
          message: 'Item added to cart',
          cartId: result.insertId,
          quantity
        };
      }
    } catch (error) {
      throw error;
    }
  }

  // Update cart item quantity
  static async updateCartItem(userId, cartId, quantity) {
    try {
      if (quantity <= 0) {
        return this.removeFromCart(userId, cartId);
      }

      // Get cart item with product info
      const [cartItems] = await db.pool.execute(
        `SELECT c.id, c.product_id, p.stock
         FROM cart c
         JOIN products p ON c.product_id = p.id
         WHERE c.id = ? AND c.user_id = ?`,
        [cartId, userId]
      );

      if (cartItems.length === 0) {
        throw new Error('Cart item not found');
      }

      // Check stock
      if (cartItems[0].stock < quantity) {
        throw new Error('Insufficient stock available');
      }

      // Update quantity
      const [result] = await db.pool.execute(
        'UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?',
        [quantity, cartId, userId]
      );

      if (result.affectedRows === 0) {
        throw new Error('Failed to update cart item');
      }

      return { message: 'Cart item updated', quantity };
    } catch (error) {
      throw error;
    }
  }

  // Remove item from cart
  static async removeFromCart(userId, cartId) {
    try {
      const [result] = await db.pool.execute(
        'DELETE FROM cart WHERE id = ? AND user_id = ?',
        [cartId, userId]
      );

      if (result.affectedRows === 0) {
        throw new Error('Cart item not found');
      }

      return { message: 'Item removed from cart' };
    } catch (error) {
      throw error;
    }
  }

  // Clear entire cart
  static async clearCart(userId) {
    try {
      const [result] = await db.pool.execute(
        'DELETE FROM cart WHERE user_id = ?',
        [userId]
      );

      return { message: 'Cart cleared', removedItems: result.affectedRows };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = CartService;