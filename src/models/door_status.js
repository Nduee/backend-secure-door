module.exports = (sequelize, DataTypes) => {
  const DoorStatus = sequelize.define('DoorStatus', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    locked: { type: DataTypes.BOOLEAN, defaultValue: true },
    battery_level: { type: DataTypes.INTEGER, defaultValue: 100 },
    last_update: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    camera_active: { type: DataTypes.BOOLEAN, defaultValue: false }
  }, { tableName: 'Door_Status', timestamps: false });
  return DoorStatus;
};
