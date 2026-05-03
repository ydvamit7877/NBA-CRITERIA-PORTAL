const Application = require('../models/Application');

class ApplicationController {
  // Create new application
  static async create(req, res) {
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
      } = req.body;

      // Validate required fields
      if (!name || !email || !phone || !subject || !criteria_title) {
        return res.status(400).json({
          success: false,
          message: 'Name, email, phone, subject, and criteria title are required'
        });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid email format'
        });
      }

      // Validate phone format (basic validation)
      if (phone.length < 10) {
        return res.status(400).json({
          success: false,
          message: 'Phone number must be at least 10 digits'
        });
      }

      const applicationData = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        institute: institute ? institute.trim() : null,
        marks: marks ? marks.trim() : null,
        college_name: college_name ? college_name.trim() : null,
        subject: subject.trim(),
        criteria_title: criteria_title.trim()
      };

      const application = await Application.create(applicationData);

      res.status(201).json({
        success: true,
        message: 'Application submitted successfully',
        data: { application }
      });

    } catch (error) {
      console.error('Create application error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to submit application'
      });
    }
  }

  // Get all applications (with filters and pagination)
  static async getAll(req, res) {
    try {
      const {
        page = 1,
        limit = 20,
        status,
        subject,
        criteria_title,
        email,
        date_from,
        date_to
      } = req.query;

      const filters = {};
      
      if (status) filters.status = status;
      if (subject) filters.subject = subject;
      if (criteria_title) filters.criteria_title = criteria_title;
      if (email) filters.email = email;
      if (date_from) filters.date_from = date_from;
      if (date_to) filters.date_to = date_to;

      const offset = (page - 1) * limit;
      
      filters.limit = parseInt(limit);
      filters.offset = offset;

      const applications = await Application.findAll(filters);
      const totalCount = await Application.getTotalCount(filters);
      const totalPages = Math.ceil(totalCount / limit);

      res.status(200).json({
        success: true,
        data: {
          applications,
          pagination: {
            current_page: parseInt(page),
            per_page: parseInt(limit),
            total_count: totalCount,
            total_pages: totalPages,
            has_next: page < totalPages,
            has_prev: page > 1
          }
        }
      });

    } catch (error) {
      console.error('Get applications error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch applications'
      });
    }
  }

  // Get application by ID
  static async getById(req, res) {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: 'Application ID is required'
        });
      }

      const application = await Application.findById(id);

      if (!application) {
        return res.status(404).json({
          success: false,
          message: 'Application not found'
        });
      }

      res.status(200).json({
        success: true,
        data: { application }
      });

    } catch (error) {
      console.error('Get application by ID error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch application'
      });
    }
  }

  // Update application status
  static async updateStatus(req, res) {
    try {
      const { id } = req.params;
      const { status, notes } = req.body;
      const reviewed_by = req.user.id;

      // Validate status
      const validStatuses = ['pending', 'reviewed', 'approved', 'rejected'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status. Must be one of: ' + validStatuses.join(', ')
        });
      }

      if (!id) {
        return res.status(400).json({
          success: false,
          message: 'Application ID is required'
        });
      }

      const updated = await Application.updateStatus(id, {
        status,
        notes: notes || null,
        reviewed_by
      });

      if (!updated) {
        return res.status(404).json({
          success: false,
          message: 'Application not found'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Application status updated successfully'
      });

    } catch (error) {
      console.error('Update application status error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to update application status'
      });
    }
  }

  // Delete application
  static async delete(req, res) {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: 'Application ID is required'
        });
      }

      // Only super_admin can delete applications
      if (req.user.role !== 'super_admin') {
        return res.status(403).json({
          success: false,
          message: 'Only super admin can delete applications'
        });
      }

      const deleted = await Application.delete(id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Application not found'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Application deleted successfully'
      });

    } catch (error) {
      console.error('Delete application error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to delete application'
      });
    }
  }

  // Get dashboard statistics
  static async getStats(req, res) {
    try {
      const stats = await Application.getStats();
      const subjectStats = await Application.getSubjectStats();
      const recentApplications = await Application.getRecentApplications(10);

      res.status(200).json({
        success: true,
        data: {
          stats,
          subjectStats,
          recentApplications
        }
      });

    } catch (error) {
      console.error('Get stats error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to fetch statistics'
      });
    }
  }

  // Export applications
  static async export(req, res) {
    try {
      const {
        status,
        subject,
        criteria_title,
        email,
        date_from,
        date_to
      } = req.query;

      const filters = {};
      
      if (status) filters.status = status;
      if (subject) filters.subject = subject;
      if (criteria_title) filters.criteria_title = criteria_title;
      if (email) filters.email = email;
      if (date_from) filters.date_from = date_from;
      if (date_to) filters.date_to = date_to;

      const applications = await Application.exportApplications(filters);

      res.status(200).json({
        success: true,
        data: {
          applications,
          export_count: applications.length,
          exported_at: new Date().toISOString()
        }
      });

    } catch (error) {
      console.error('Export applications error:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to export applications'
      });
    }
  }
}

module.exports = ApplicationController;

