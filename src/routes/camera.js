const express = require('express');
const router = express.Router();
const controller = require('../controllers/cameraController');
const { authenticate } = require('../middleware/auth');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.get('/stream', authenticate, controller.stream);
router.post('/capture', authenticate, upload.single('image'), controller.capture);
router.get('/recordings', authenticate, controller.listRecordings);
router.delete('/recordings/:id', authenticate, controller.deleteRecording);

module.exports = router;
