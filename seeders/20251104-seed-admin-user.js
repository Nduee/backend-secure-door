'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  async up (queryInterface, Sequelize) {
    const passwordHash = await bcrypt.hash('adminpass', 10);
    return queryInterface.bulkInsert('Users', [{
      google_id: null,
      email: 'admin@example.com',
      name: 'Administrator',
      role: 'admin',
      face_data: null,
      password_hash: passwordHash,
      refresh_token: null,
      created_at: new Date(),
      updated_at: new Date()
    }], {});
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('Users', { email: 'admin@example.com' }, {});
  }
};
