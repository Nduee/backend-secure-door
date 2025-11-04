const express = require('express');
const router = express.Router();
const controller = require('../controllers/analyticsController');
const { authenticate } = require('../middleware/auth');

router.get('/dashboard', authenticate, controller.dashboard);
router.get('/reports', authenticate, controller.reports);
router.post('/export', authenticate, controller.exportReport);

module.exports = router;
