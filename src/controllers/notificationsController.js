const db = require('../models');

async function list(req, res, next) {
  try {
    const notifications = await db.Notification.findAll({ where: { user_id: req.user.id }, order: [['created_at','DESC']] });
    res.json(notifications);
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const { user_id, type, title, message } = req.body;
    const n = await db.Notification.create({ user_id, type, title, message });
    res.status(201).json(n);
  } catch (err) { next(err); }
}

async function markRead(req, res, next) {
  try {
    const id = req.params.id;
    const n = await db.Notification.findByPk(id);
    if (!n) return res.status(404).json({ error: 'Not found' });
    n.read = true;
    await n.save();
    res.json({ success: true });
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const id = req.params.id;
    const n = await db.Notification.findByPk(id);
    if (!n) return res.status(404).json({ error: 'Not found' });
    await n.destroy();
    res.json({ success: true });
  } catch (err) { next(err); }
}

module.exports = { list, create, markRead, remove };
