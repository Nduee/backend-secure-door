const db = require('../models');

async function listUsers(req, res, next) {
  try {
    const users = await db.User.findAll({ attributes: ['id','email','name','role','created_at'] });
    res.json(users);
  } catch (err) { next(err); }
}

async function createUser(req, res, next) {
  try {
    const { email, name, role } = req.body;
    const user = await db.User.create({ email, name, role });
    res.status(201).json(user);
  } catch (err) { next(err); }
}

async function updateUser(req, res, next) {
  try {
    const id = req.params.id;
    const user = await db.User.findByPk(id);
    if (!user) return res.status(404).json({ error: 'Not found' });
    await user.update(req.body);
    res.json(user);
  } catch (err) { next(err); }
}

async function deleteUser(req, res, next) {
  try {
    const id = req.params.id;
    const user = await db.User.findByPk(id);
    if (!user) return res.status(404).json({ error: 'Not found' });
    await user.destroy();
    res.json({ success: true });
  } catch (err) { next(err); }
}

async function faceRegister(req, res, next) {
  try {
    const id = req.params.id;
    // For now, store file path in face_data meta
    const user = await db.User.findByPk(id);
    if (!user) return res.status(404).json({ error: 'Not found' });
    user.face_data = { file: req.file ? req.file.path : null };
    await user.save();
    res.json({ success: true, face_data: user.face_data });
  } catch (err) { next(err); }
}

module.exports = { listUsers, createUser, updateUser, deleteUser, faceRegister };
