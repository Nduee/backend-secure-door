'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Door_Status', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      locked: { type: Sequelize.BOOLEAN, defaultValue: true },
      battery_level: { type: Sequelize.INTEGER, defaultValue: 100 },
      last_update: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      camera_active: { type: Sequelize.BOOLEAN, defaultValue: false }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Door_Status');
  }
};
