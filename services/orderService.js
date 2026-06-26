const db = require('../config/database');

class OrderService {
  // Place new order from cart
  static async placeOrder(userId, shippingAddress, shippingCity, shippingZip, paymentMethod) {
    const connection = await db.pool.getConnection();

    try {
      await connection.beginTransaction();

      // Get cart items
      const [cartItems] = await connection.execute(
        `SELECT c.product_id, c.quantity, p.price, p.stock
         FROM cart c
         JOIN products p ON c.product_id = p.id
         WHERE c.user_id = ?`,
        [userId]
      );

      if (cartItems.length === 0) {
        throw new Error('Cart is empty');
      }

      // Validate stock for all items
      for (const item of cartItems) {
        if (item.stock < item.quantity) {
          throw new Error(`Insufficient stock for product ${item.product_id}`);
        }
      }

      // Calculate total amount
      const totalAmount = cartItems.reduce((sum, item) => 
        sum + (item.price * item.quantity), 0
      );

      // Create order
      const [orderResult] = await connection.execute(
        `INSERT INTO orders (user_id, total_amount, shipping_address, shipping_city, shipping_zip, payment_method) 
         VALUES (?, ?, ?, ?, ?, ?)`,
        [userId, totalAmount, shippingAddress, shippingCity, shippingZip, paymentMethod]
      );

      const orderId = orderResult.insertId;

      // Create order items and update stock
      for (const item of cartItems) {
        // Insert order item
        await connection.execute(
          `INSERT INTO order_items (order_id, product_id, quantity, price, subtotal) 
           VALUES (?, ?, ?, ?, ?)`,
          [orderId, item.product_id, item.quantity, item.price, item.price * item.quantity]
        );

        // Update product stock
        await connection.execute(
          'UPDATE products SET stock = stock - ? WHERE id = ?',
          [item.quantity, item.product_id]
        );
      }

      // Clear cart
      await connection.execute(
        'DELETE FROM cart WHERE user_id = ?',
        [userId]
      );

      await connection.commit();

      return {
        orderId,
        totalAmount: parseFloat(totalAmount.toFixed(2)),
        itemCount: cartItems.length,
        status: 'pending'
      };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  // Get user's order history
  static async getUserOrders(userId, limit = 50, offset = 0) {
    try {
      const [orders] = await db.pool.execute(
        `SELECT id, total_amount, status, payment_status, created_at, updated_at
         FROM orders
         WHERE user_id = ?
         ORDER BY created_at DESC
         LIMIT ? OFFSET ?`,
        [userId, limit, offset]
      );

      return orders;
    } catch (error) {
      throw error;
    }
  }

  // Get order details with items
  static async getOrderDetails(orderId, userId) {
    try {
      // Get order
      const [orders] = await db.pool.execute(
        `SELECT 
          id, user_id, total_amount, status, payment_status,
          shipping_address, shipping_city, shipping_zip, payment_method,
          created_at, updated_at
         FROM orders
         WHERE id = ? AND user_id = ?`,
        [orderId, userId]
      );

      if (orders.length === 0) {
        throw new Error('Order not found');
      }

      const order = orders[0];

      // Get order items
      const [items] = await db.pool.execute(
        `SELECT 
          oi.id, oi.product_id, oi.quantity, oi.price, oi.subtotal,
          p.title, p.image_url
         FROM order_items oi
         JOIN products p ON oi.product_id = p.id
         WHERE oi.order_id = ?`,
        [orderId]
      );

      return {
        ...order,
        items
      };
    } catch (error) {
      throw error;
    }
  }

  // Update order status
  static async updateOrderStatus(orderId, status) {
    try {
      const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
      
      if (!validStatuses.includes(status)) {
        throw new Error('Invalid order status');
      }

      const [result] = await db.pool.execute(
        'UPDATE orders SET status = ? WHERE id = ?',
        [status, orderId]
      );

      if (result.affectedRows === 0) {
        throw new Error('Order not found');
      }

      return { message: 'Order status updated', orderId, status };
    } catch (error) {
      throw error;
    }
  }

  // Update payment status
  static async updatePaymentStatus(orderId, paymentStatus) {
    try {
      const validPaymentStatuses = ['unpaid', 'paid', 'failed'];
      
      if (!validPaymentStatuses.includes(paymentStatus)) {
        throw new Error('Invalid payment status');
      }

      const [result] = await db.pool.execute(
        'UPDATE orders SET payment_status = ? WHERE id = ?',
        [paymentStatus, orderId]
      );

      if (result.affectedRows === 0) {
        throw new Error('Order not found');
      }

      return { message: 'Payment status updated', orderId, paymentStatus };
    } catch (error) {
      throw error;
    }
  }

  // Cancel order
  static async cancelOrder(orderId, userId) {
    const connection = await db.pool.getConnection();

    try {
      await connection.beginTransaction();

      // Get order
      const [orders] = await connection.execute(
        'SELECT id, status FROM orders WHERE id = ? AND user_id = ?',
        [orderId, userId]
      );

      if (orders.length === 0) {
        throw new Error('Order not found');
      }

      const order = orders[0];

      if (order.status === 'delivered' || order.status === 'cancelled') {
        throw new Error(`Cannot cancel an ${order.status} order`);
      }

      // Get order items
      const [items] = await connection.execute(
        'SELECT product_id, quantity FROM order_items WHERE order_id = ?',
        [orderId]
      );

      // Restore stock
      for (const item of items) {
        await connection.execute(
          'UPDATE products SET stock = stock + ? WHERE id = ?',
          [item.quantity, item.product_id]
        );
      }

      // Update order status
      await connection.execute(
        'UPDATE orders SET status = ? WHERE id = ?',
        ['cancelled', orderId]
      );

      await connection.commit();

      return { message: 'Order cancelled successfully', orderId };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }
}

module.exports = OrderService;