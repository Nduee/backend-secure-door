const express = require('express');
const router = express.Router();
const controller = require('../controllers/notificationsController');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, controller.list);
router.post('/', authenticate, controller.create);
router.put('/:id/read', authenticate, controller.markRead);
router.delete('/:id', authenticate, controller.remove);

module.exports = router;
