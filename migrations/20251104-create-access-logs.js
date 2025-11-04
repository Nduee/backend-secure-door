'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Access_Logs', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      user_id: { type: Sequelize.INTEGER },
      action: { type: Sequelize.STRING },
      timestamp: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      success: { type: Sequelize.BOOLEAN, defaultValue: false },
      method: { type: Sequelize.STRING },
      ip_address: { type: Sequelize.STRING }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Access_Logs');
  }
};
