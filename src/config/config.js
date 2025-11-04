const path = require('path');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env') });

module.exports = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3000,
  db: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || 'securedoor_db',
    username: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'Konane1!',
    dialect: 'postgres'
  },
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || 'access_secret',
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'refresh_secret',
    accessExpiry: process.env.JWT_ACCESS_EXP || '15m',
    refreshExpiry: process.env.JWT_REFRESH_EXP || '7d'
  },
  logLevel: process.env.LOG_LEVEL || 'info'
};
