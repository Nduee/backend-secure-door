module.exports = (sequelize, DataTypes) => {
  const CameraRecord = sequelize.define('CameraRecord', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    filename: { type: DataTypes.STRING },
    timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    event_type: { type: DataTypes.STRING },
    file_size: { type: DataTypes.INTEGER }
  }, { tableName: 'Camera_Records', timestamps: false });
  return CameraRecord;
};
