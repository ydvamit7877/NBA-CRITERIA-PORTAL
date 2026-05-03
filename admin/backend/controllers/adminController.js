const AdminUser = require('../models/AdminUser');

class AdminController {
  
  // Get all admin users
  static async getAllAdmins(req, res) {
    try {
      const admins = await AdminUser.getAll();
      
      // Remove passwords from response
      const sanitizedAdmins = admins.map(admin => ({
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        is_active: admin.is_active,
        created_at: admin.created_at,
        last_login: admin.last_login
      }));

      res.status(200).json({
        success: true,
        data: {
          admins: sanitizedAdmins
        }
      });

    } catch (error) {
      console.error('Get all admins error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch admin users'
      });
    }
  }

  // Create new admin user
  static async createAdmin(req, res) {
    try {
      const { name, email, password, role = 'admin' } = req.body;

      // Validate input
      if (!name || !email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, and password are required'
        });
      }

      // Check if email already exists
      const existingAdmin = await AdminUser.findByEmail(email);
      if (existingAdmin) {
        return res.status(409).json({
          success: false,
          message: 'Admin with this email already exists'
        });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid email address'
        });
      }

      // Validate password strength
      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'Password must be at least 6 characters long'
        });
      }

      // Create admin user
      const admin = await AdminUser.create({
        name: name.trim(),
        email: email.toLowerCase().trim(),
        password,
        role: role || 'admin'
      });

      // Return success response (without password)
      res.status(201).json({
        success: true,
        message: 'Admin user created successfully',
        data: {
          admin: {
            id: admin.id,
            name: admin.name,
            email: admin.email,
            role: admin.role
          }
        }
      });

    } catch (error) {
      console.error('Create admin error:', error);
      
      // Handle duplicate email error
      if (error.message.includes('Duplicate entry')) {
        return res.status(409).json({
          success: false,
          message: 'Admin with this email already exists'
        });
      }

      res.status(500).json({
        success: false,
        message: 'Failed to create admin user'
      });
    }
  }

  // Update admin user
  static async updateAdmin(req, res) {
    try {
      const { id } = req.params;
      const { name, email, role, is_active } = req.body;

      // Validate input
      if (!name || !email || !role) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, and role are required'
        });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: 'Please provide a valid email address'
        });
      }

      // Check if admin exists
      const existingAdmin = await AdminUser.findById(id);
      if (!existingAdmin) {
        return res.status(404).json({
          success: false,
          message: 'Admin user not found'
        });
      }

      // Check if email is already taken by another admin
      const adminWithEmail = await AdminUser.findByEmail(email);
      if (adminWithEmail && adminWithEmail.id !== parseInt(id)) {
        return res.status(409).json({
          success: false,
          message: 'Another admin with this email already exists'
        });
      }

      // Update admin user
      const updated = await AdminUser.update(id, {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        role,
        is_active: is_active !== undefined ? is_active : existingAdmin.is_active
      });

      if (!updated) {
        return res.status(500).json({
          success: false,
          message: 'Failed to update admin user'
        });
      }

      // Get updated admin
      const updatedAdmin = await AdminUser.findById(id);

      res.status(200).json({
        success: true,
        message: 'Admin user updated successfully',
        data: {
          admin: {
            id: updatedAdmin.id,
            name: updatedAdmin.name,
            email: updatedAdmin.email,
            role: updatedAdmin.role,
            is_active: updatedAdmin.is_active,
            created_at: updatedAdmin.created_at,
            last_login: updatedAdmin.last_login
          }
        }
      });

    } catch (error) {
      console.error('Update admin error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to update admin user'
      });
    }
  }

  // Delete admin user
  static async deleteAdmin(req, res) {
    try {
      const { id } = req.params;

      // Prevent deleting yourself
      if (parseInt(id) === req.user.id) {
        return res.status(400).json({
          success: false,
          message: 'You cannot delete your own account'
        });
      }

      // Check if admin exists
      const existingAdmin = await AdminUser.findById(id);
      if (!existingAdmin) {
        return res.status(404).json({
          success: false,
          message: 'Admin user not found'
        });
      }

      // Delete admin user
      const deleted = await AdminUser.delete(id);

      if (!deleted) {
        return res.status(500).json({
          success: false,
          message: 'Failed to delete admin user'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Admin user deleted successfully'
      });

    } catch (error) {
      console.error('Delete admin error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to delete admin user'
      });
    }
  }

  // Change admin password
  static async changePassword(req, res) {
    try {
      const { id } = req.params;
      const { password } = req.body;

      // Validate input
      if (!password) {
        return res.status(400).json({
          success: false,
          message: 'Password is required'
        });
      }

      // Validate password strength
      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'Password must be at least 6 characters long'
        });
      }

      // Check if admin exists
      const existingAdmin = await AdminUser.findById(id);
      if (!existingAdmin) {
        return res.status(404).json({
          success: false,
          message: 'Admin user not found'
        });
      }

      // Update password
      const updated = await AdminUser.changePassword(id, password);

      if (!updated) {
        return res.status(500).json({
          success: false,
          message: 'Failed to change password'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Password changed successfully'
      });

    } catch (error) {
      console.error('Change password error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to change password'
      });
    }
  }

  // Get admin by ID
  static async getAdminById(req, res) {
    try {
      const { id } = req.params;
      
      const admin = await AdminUser.findById(id);

      if (!admin) {
        return res.status(404).json({
          success: false,
          message: 'Admin user not found'
        });
      }

      // Remove password hash
      const sanitizedAdmin = {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        is_active: admin.is_active,
        created_at: admin.created_at,
        last_login: admin.last_login
      };

      res.status(200).json({
        success: true,
        data: {
          admin: sanitizedAdmin
        }
      });

    } catch (error) {
      console.error('Get admin by ID error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch admin user'
      });
    }
  }
}

module.exports = AdminController;
