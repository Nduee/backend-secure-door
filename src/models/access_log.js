module.exports = (sequelize, DataTypes) => {
  const AccessLog = sequelize.define('AccessLog', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER },
    action: { type: DataTypes.STRING },
    timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    success: { type: DataTypes.BOOLEAN, defaultValue: false },
    method: { type: DataTypes.STRING },
    ip_address: { type: DataTypes.STRING }
  }, { tableName: 'Access_Logs', timestamps: false });
  return AccessLog;
};
