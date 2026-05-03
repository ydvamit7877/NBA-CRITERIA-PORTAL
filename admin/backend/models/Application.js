const { pool } = require('../config/database');

class Application {
  static async create(applicationData) {
    try {
      const {
        name,
        email,
        phone,
        institute,
        marks,
        college_name,
        subject,
        criteria_title
      } = applicationData;

      const [result] = await pool.execute(
        `INSERT INTO applications 
        (name, email, phone, institute, marks, college_name, subject, criteria_title) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [name, email, phone, institute, marks, college_name, subject, criteria_title]
      );

      return { id: result.insertId, ...applicationData };
    } catch (error) {
      throw new Error(`Failed to create application: ${error.message}`);
    }
  }

  static async findAll(filters = {}) {
    try {
      let query = `
        SELECT 
          a.*,
          au.name as reviewed_by_name
        FROM applications a
        LEFT JOIN admin_users au ON a.reviewed_by = au.id
        WHERE 1=1
      `;
      
      const params = [];

      // Add filters
      if (filters.status) {
        query += ' AND a.status = ?';
        params.push(filters.status);
      }

      if (filters.subject) {
        query += ' AND a.subject LIKE ?';
        params.push(`%${filters.subject}%`);
      }

      if (filters.criteria_title) {
        query += ' AND a.criteria_title LIKE ?';
        params.push(`%${filters.criteria_title}%`);
      }

      if (filters.email) {
        query += ' AND a.email LIKE ?';
        params.push(`%${filters.email}%`);
      }

      if (filters.date_from) {
        query += ' AND DATE(a.created_at) >= ?';
        params.push(filters.date_from);
      }

      if (filters.date_to) {
        query += ' AND DATE(a.created_at) <= ?';
        params.push(filters.date_to);
      }

      // Add ordering
      query += ' ORDER BY a.created_at DESC';

      // Add pagination
      if (filters.limit) {
        query += ' LIMIT ?';
        params.push(parseInt(filters.limit));
      }

      if (filters.offset) {
        query += ' OFFSET ?';
        params.push(parseInt(filters.offset));
      }

      const [rows] = await pool.execute(query, params);
      return rows;
    } catch (error) {
      throw new Error(`Failed to fetch applications: ${error.message}`);
    }
  }

  static async findById(id) {
    try {
      const [rows] = await pool.execute(
        `SELECT 
          a.*,
          au.name as reviewed_by_name,
          au.email as reviewed_by_email
        FROM applications a
        LEFT JOIN admin_users au ON a.reviewed_by = au.id
        WHERE a.id = ?`,
        [id]
      );

      return rows[0] || null;
    } catch (error) {
      throw new Error(`Failed to fetch application: ${error.message}`);
    }
  }

  static async updateStatus(id, { status, notes, reviewed_by }) {
    try {
      const [result] = await pool.execute(
        `UPDATE applications 
        SET status = ?, notes = ?, reviewed_by = ?, reviewed_at = NOW() 
        WHERE id = ?`,
        [status, notes, reviewed_by, id]
      );

      return result.affectedRows > 0;
    } catch (error) {
      throw new Error(`Failed to update application status: ${error.message}`);
    }
  }

  static async delete(id) {
    try {
      const [result] = await pool.execute(
        'DELETE FROM applications WHERE id = ?',
        [id]
      );

      return result.affectedRows > 0;
    } catch (error) {
      throw new Error(`Failed to delete application: ${error.message}`);
    }
  }

  static async getStats() {
    try {
      const [rows] = await pool.execute('CALL GetDashboardStats()');
      return rows[0][0]; // First row from the stored procedure result
    } catch (error) {
      // Fallback if stored procedure fails
      const [rows] = await pool.execute(`
        SELECT 
          (SELECT COUNT(*) FROM applications WHERE status = 'pending') as pending_applications,
          (SELECT COUNT(*) FROM applications WHERE created_at >= DATE_SUB(NOW(), INTERVAL 30 DAY)) as applications_this_month,
          (SELECT COUNT(*) FROM admin_users WHERE is_active = TRUE) as active_admins,
          (SELECT COUNT(DISTINCT subject) FROM applications) as unique_subjects
      `);
      
      return rows[0];
    }
  }

  static async getSubjectStats() {
    try {
      const [rows] = await pool.execute(`
        SELECT 
          subject,
          criteria_title,
          COUNT(*) as total_applications,
          SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending_count,
          SUM(CASE WHEN status = 'approved' THEN 1 ELSE 0 END) as approved_count,
          SUM(CASE WHEN status = 'rejected' THEN 1 ELSE 0 END) as rejected_count
        FROM applications
        GROUP BY subject, criteria_title
        ORDER BY total_applications DESC
      `);

      return rows;
    } catch (error) {
      throw new Error(`Failed to fetch subject statistics: ${error.message}`);
    }
  }

  static async getRecentApplications(limit = 10) {
    try {
      const [rows] = await pool.execute(
        'SELECT * FROM applications ORDER BY created_at DESC LIMIT ?',
        [limit]
      );

      return rows;
    } catch (error) {
      throw new Error(`Failed to fetch recent applications: ${error.message}`);
    }
  }

  static async getTotalCount(filters = {}) {
    try {
      let query = 'SELECT COUNT(*) as total FROM applications WHERE 1=1';
      const params = [];

      if (filters.status) {
        query += ' AND status = ?';
        params.push(filters.status);
      }

      if (filters.subject) {
        query += ' AND subject LIKE ?';
        params.push(`%${filters.subject}%`);
      }

      if (filters.criteria_title) {
        query += ' AND criteria_title LIKE ?';
        params.push(`%${filters.criteria_title}%`);
      }

      if (filters.email) {
        query += ' AND email LIKE ?';
        params.push(`%${filters.email}%`);
      }

      if (filters.date_from) {
        query += ' AND DATE(created_at) >= ?';
        params.push(filters.date_from);
      }

      if (filters.date_to) {
        query += ' AND DATE(created_at) <= ?';
        params.push(filters.date_to);
      }

      const [rows] = await pool.execute(query, params);
      return rows[0].total;
    } catch (error) {
      throw new Error(`Failed to get total count: ${error.message}`);
    }
  }

  static async exportApplications(filters = {}) {
    try {
      const applications = await this.findAll({ ...filters, limit: 10000 }); // Large limit for export
      return applications;
    } catch (error) {
      throw new Error(`Failed to export applications: ${error.message}`);
    }
  }
}

module.exports = Application;

