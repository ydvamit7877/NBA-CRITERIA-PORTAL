
const mysql = require('mysql2/promise');
require('dotenv').config();



// Check if we should use mock database (for testing without MySQL)
// Force real database by default, unless explicitly set to mock
const useMockDb = false; // Force real database - disable mock database

// Use mock database for testing
if (useMockDb) {
  console.log('🧪 Using Mock Database for testing');
  const { pool: mockPool } = require('../mockDatabase');
  
  module.exports = {
    pool: mockPool,
    testConnection: async () => {
      console.log('✅ Mock Database connected successfully');
    }
  };
} else {
  // Real MySQL connection
  const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'education_portal',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    acquireTimeout: 60000,
    timeout: 60000,
    reconnect: true
  });

  // Test connection
  const testConnection = async () => {
    try {
      const connection = await pool.getConnection();
      console.log('✅ MySQL Database connected successfully');
      connection.release();
    } catch (error) {
      console.error('❌ MySQL connection failed:', error.message);
    }
  };

  module.exports = {
    pool,
    testConnection
  };
}

