const db = require('../models');
const { getIO } = require('../sockets');

async function getStatus(req, res, next) {
  try {
    // read from Door_Status table; create default if none
    const DoorStatus = db.sequelize.models.DoorStatus || null;
    if (!DoorStatus) {
      // fallback stub
      return res.json({ locked: true, battery_level: 100, camera_active: false });
    }
    const status = await DoorStatus.findOne({ order: [['id','DESC']] });
    res.json(status);
  } catch (err) { next(err); }
}

async function controlDoor(req, res, next) {
  try {
    const { action } = req.body; // 'lock' or 'unlock'
    // TODO: integrate with hardware. Here we emit socket event for listeners
    try { getIO().emit('door:control', { action, by: req.user ? req.user.id : null }); } catch (e) {}
    res.json({ success: true, action });
  } catch (err) { next(err); }
}

async function updateSettings(req, res, next) {
  try {
    // store in System_Settings (not implemented fully)
    res.json({ success: true, settings: req.body });
  } catch (err) { next(err); }
}

module.exports = { getStatus, controlDoor, updateSettings };
