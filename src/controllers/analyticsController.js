const db = require('../models');

async function dashboard(req, res, next) {
  try {
    // Simple example: count accesses per user
    const counts = await db.AccessLog.findAll({
      attributes: ['user_id', [db.Sequelize.fn('COUNT', db.Sequelize.col('id')), 'count']],
      group: ['user_id'],
      limit: 100
    });
    res.json({ counts });
  } catch (err) { next(err); }
}

async function reports(req, res, next) {
  try {
    // Return a paginated access log
    const logs = await db.AccessLog.findAll({ limit: 200, order: [['timestamp','DESC']] });
    res.json(logs);
  } catch (err) { next(err); }
}

async function exportReport(req, res, next) {
  try {
    // In production, generate CSV/Excel and return a URL or stream
    res.json({ success: true, message: 'export started' });
  } catch (err) { next(err); }
}

module.exports = { dashboard, reports, exportReport };
