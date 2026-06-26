const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const db = require('./config/database');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Test database connection
db.testConnection();

// API Routes
const routes = require("./routes");

app.use("/api", routes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Mini Commerce API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      products: '/api/products',
      cart: '/api/cart',
      orders: '/api/orders',
      health: '/health'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint not found'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║     Mini Commerce API Server Started   ║
╚════════════════════════════════════════╝
  
  🚀 Server running on: http://localhost:${PORT}
  📊 Environment: ${process.env.NODE_ENV}
  
  Available Routes:
  ✓ POST   /api/auth/register
  ✓ POST   /api/auth/login
  ✓ GET    /api/auth/profile
  
  ✓ GET    /api/products
  ✓ GET    /api/products/:id
  ✓ GET    /api/products/search?q=term
  ✓ GET    /api/products/categories
  ✓ POST   /api/products
  ✓ PUT    /api/products/:id
  ✓ DELETE /api/products/:id
  
  ✓ GET    /api/cart
  ✓ POST   /api/cart/add
  ✓ PUT    /api/cart/:cartId
  ✓ DELETE /api/cart/:cartId
  
  ✓ POST   /api/orders/place
  ✓ GET    /api/orders
  ✓ GET    /api/orders/:orderId
  ✓ PUT    /api/orders/:orderId/cancel
  ✓ PUT    /api/orders/:orderId/status
  ✓ PUT    /api/orders/:orderId/payment-status
  
  🔒 Health Check: GET /health
  
  `);
});