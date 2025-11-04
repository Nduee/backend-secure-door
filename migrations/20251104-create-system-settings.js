'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('System_Settings', {
      id: { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true },
      key: { type: Sequelize.STRING, unique: true },
      value: { type: Sequelize.TEXT },
      updated_at: { type: Sequelize.DATE, allowNull: false, defaultValue: Sequelize.fn('NOW') },
      updated_by: { type: Sequelize.INTEGER }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('System_Settings');
  }
};
