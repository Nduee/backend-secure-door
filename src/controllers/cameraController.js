const db = require('../models');

async function stream(req, res, next) {
  // Streaming requires integration with camera hardware; return a stub URL
  res.json({ streamUrl: 'rtsp://camera.local/stream' });
}

async function capture(req, res, next) {
  try {
    // Save a Camera_Records entry (if model exists)
    const CameraRecord = db.sequelize.models.CameraRecord || null;
    if (CameraRecord && req.file) {
      await CameraRecord.create({ filename: req.file.filename, timestamp: new Date(), event_type: 'manual', file_size: req.file.size });
    }
    res.json({ success: true, file: req.file ? req.file.path : null });
  } catch (err) { next(err); }
}

async function listRecordings(req, res, next) {
  try {
    const CameraRecord = db.sequelize.models.CameraRecord || null;
    if (!CameraRecord) return res.json([]);
    const rows = await CameraRecord.findAll({ limit: 100, order: [['timestamp','DESC']] });
    res.json(rows);
  } catch (err) { next(err); }
}

async function deleteRecording(req, res, next) {
  try {
    const id = req.params.id;
    const CameraRecord = db.sequelize.models.CameraRecord || null;
    if (!CameraRecord) return res.status(404).json({ error: 'Not found' });
    const rec = await CameraRecord.findByPk(id);
    if (!rec) return res.status(404).json({ error: 'Not found' });
    await rec.destroy();
    res.json({ success: true });
  } catch (err) { next(err); }
}

module.exports = { stream, capture, listRecordings, deleteRecording };
