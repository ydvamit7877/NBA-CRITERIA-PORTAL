const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const AdminController = require('../controllers/adminController');

// Admin CRUD routes
router.get('/', authenticateToken, AdminController.getAllAdmins);
router.get('/:id', authenticateToken, AdminController.getAdminById);
router.post('/', authenticateToken, AdminController.createAdmin);
router.put('/:id', authenticateToken, AdminController.updateAdmin);
router.delete('/:id', authenticateToken, AdminController.deleteAdmin);

// Password management
router.put('/:id/password', authenticateToken, AdminController.changePassword);

module.exports = router;