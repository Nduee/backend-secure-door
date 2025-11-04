const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const usersRoutes = require('./users');
const doorRoutes = require('./door');
const cameraRoutes = require('./camera');
const analyticsRoutes = require('./analytics');
const notificationsRoutes = require('./notifications');

router.use('/auth', authRoutes);
router.use('/users', usersRoutes);
router.use('/door', doorRoutes);
router.use('/camera', cameraRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/notifications', notificationsRoutes);

module.exports = router;
