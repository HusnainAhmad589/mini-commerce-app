const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

class AuthService {
  // Hash password
  static async hashPassword(password) {
    return bcrypt.hash(password, 10);
  }

  // Compare passwords
  static async comparePassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword);
  }

  // Generate JWT token
  static generateToken(userId, email) {
    return jwt.sign(
      { id: userId, email: email },
      process.env.JWT_SECRET || 'default_secret',
      { expiresIn: '24h' }
    );
  }

  // Verify JWT token
  static verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET || 'default_secret');
    } catch (error) {
      return null;
    }
  }

  // Register new user
  static async register(name, email, password) {
    try {
      // Check if user already exists
      const [existingUser] = await db.pool.execute(
        'SELECT id FROM users WHERE email = ?',
        [email]
      );

      if (existingUser.length > 0) {
        throw new Error('User with this email already exists');
      }

      // Hash password
      const hashedPassword = await this.hashPassword(password);

      // Insert user
      const [result] = await db.pool.execute(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, hashedPassword]
      );

      return {
        id: result.insertId,
        name,
        email
      };
    } catch (error) {
      throw error;
    }
  }

  // Login user
  static async login(email, password) {
    try {
      // Find user
      const [users] = await db.pool.execute(
        'SELECT id, name, email, password FROM users WHERE email = ?',
        [email]
      );

      if (users.length === 0) {
        throw new Error('User not found');
      }

      const user = users[0];

      // Compare passwords
      const passwordMatch = await this.comparePassword(password, user.password);

      if (!passwordMatch) {
        throw new Error('Invalid password');
      }

      // Generate token
      const token = this.generateToken(user.id, user.email);

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        token
      };
    } catch (error) {
      throw error;
    }
  }

  // Get user by ID
  static async getUserById(userId) {
    try {
      const [users] = await db.pool.execute(
        'SELECT id, name, email, phone, address, city, zip_code, created_at FROM users WHERE id = ?',
        [userId]
      );

      if (users.length === 0) {
        throw new Error('User not found');
      }

      return users[0];
    } catch (error) {
      throw error;
    }
  }
}

module.exports = AuthService;