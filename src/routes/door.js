const express = require('express');
const router = express.Router();
const controller = require('../controllers/doorController');
const { authenticate } = require('../middleware/auth');

router.get('/status', authenticate, controller.getStatus);
router.post('/control', authenticate, controller.controlDoor);
router.put('/settings', authenticate, controller.updateSettings);

module.exports = router;
