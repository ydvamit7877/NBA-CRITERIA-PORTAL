const jwt = require('jsonwebtoken');
const { pool } = require('../config/database');

class AdminUser {
  static async create({ name, email, password, role = 'admin' }) {
    try {
      const [result] = await pool.execute(
        'INSERT INTO admin_users (name, email, password, role) VALUES (?, ?, ?, ?)',
        [name, email, password, role]
      );

      return { id: result.insertId, name, email, role };
    } catch (error) {
      throw new Error(`Failed to create admin user: ${error.message}`);
    }
  }

  static async findByEmail(email) {
    try {
      const [rows] = await pool.execute(
        'SELECT * FROM admin_users WHERE email = ? AND is_active = TRUE',
        [email]
      );
      
      return rows[0] || null;
    } catch (error) {
      throw new Error(`Failed to find admin user: ${error.message}`);
    }
  }

  static async findById(id) {
    try {
      const [rows] = await pool.execute(
        'SELECT id, name, email, role, is_active, created_at, last_login FROM admin_users WHERE id = ?',
        [id]
      );
      
      return rows[0] || null;
    } catch (error) {
      throw new Error(`Failed to find admin user: ${error.message}`);
    }
  }

  static async validatePassword(plainPassword, storedPassword) {
    return plainPassword === storedPassword;
  }

  static async updateLastLogin(id) {
    try {
      await pool.execute(
        'UPDATE admin_users SET last_login = NOW() WHERE id = ?',
        [id]
      );
    } catch (error) {
      throw new Error(`Failed to update last login: ${error.message}`);
    }
  }

  static async generateToken(user) {
    const payload = {
      id: user.id,
      email: user.email,
      role: user.role
    };
    
    return jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d'
    });
  }

  static async getAll() {
    try {
      const [rows] = await pool.execute(
        'SELECT id, name, email, role, is_active, created_at, last_login FROM admin_users ORDER BY created_at DESC'
      );
      
      return rows;
    } catch (error) {
      throw new Error(`Failed to get admin users: ${error.message}`);
    }
  }

  static async update(id, { name, email, role, is_active }) {
    try {
      const [result] = await pool.execute(
        'UPDATE admin_users SET name = ?, email = ?, role = ?, is_active = ? WHERE id = ?',
        [name, email, role, is_active, id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error(`Failed to update admin user: ${error.message}`);
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(
        'DELETE FROM admin_users WHERE id = ?',
        [id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw new Error(`Failed to delete admin user: ${error.message}`);
    }
  }

  static async changePassword(id, newPassword) {
    try {
      const [result] = await pool.execute(
        'UPDATE admin_users SET password = ? WHERE id = ?',
        [newPassword, id]
      );

      return result.affectedRows > 0;
    } catch (error) {
      throw new Error(`Failed to change password: ${error.message}`);
    }
  }
}

module.exports = AdminUser;

