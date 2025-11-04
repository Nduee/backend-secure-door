const { Sequelize, DataTypes } = require('sequelize');
const config = require('../config/config');

const sequelize = new Sequelize(
  config.db.database,
  config.db.username,
  config.db.password,
  {
    host: config.db.host,
    port: config.db.port,
    dialect: config.db.dialect,
    logging: false
  }
);

const db = { sequelize, Sequelize };

// register models
db.User = require('./user')(sequelize, DataTypes);
db.AccessLog = require('./access_log')(sequelize, DataTypes);
db.DoorStatus = require('./door_status')(sequelize, DataTypes);
db.Notification = require('./notification')(sequelize, DataTypes);
db.CameraRecord = require('./camera_record')(sequelize, DataTypes);
db.SystemSetting = require('./system_setting')(sequelize, DataTypes);

module.exports = db;
