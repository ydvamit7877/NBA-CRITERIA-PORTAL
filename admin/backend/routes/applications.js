const express = require('express');
const router = express.Router();
const ApplicationController = require('../controllers/applicationController');
const { authenticateToken } = require('../middleware/auth');

// Public routes (no authentication required for form submissions)
router.post('/', ApplicationController.create);

// Protected routes (require admin authentication)
router.get('/', authenticateToken, ApplicationController.getAll);
router.get('/stats', authenticateToken, ApplicationController.getStats);
router.get('/export', authenticateToken, ApplicationController.export);
router.get('/:id', authenticateToken, ApplicationController.getById);
router.put('/:id/status', authenticateToken, ApplicationController.updateStatus);
router.delete('/:id', authenticateToken, ApplicationController.delete);

module.exports = router;