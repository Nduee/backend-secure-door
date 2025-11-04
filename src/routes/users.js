const express = require('express');
const router = express.Router();
const controller = require('../controllers/usersController');
const { authenticate } = require('../middleware/auth');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });

router.get('/', authenticate, controller.listUsers);
router.post('/', authenticate, controller.createUser);
router.put('/:id', authenticate, controller.updateUser);
router.delete('/:id', authenticate, controller.deleteUser);
router.post('/:id/face-register', authenticate, upload.single('face'), controller.faceRegister);

module.exports = router;
