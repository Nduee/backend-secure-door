require('dotenv').config();
const http = require('http');
const app = require('./app');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);
const { initSocket } = require('./sockets');
initSocket(server);

server.listen(PORT, () => {
  logger.info(`Server listening on port ${PORT}`);
});

// graceful shutdown
process.on('SIGINT', () => {
  logger.info('Shutting down...');
  server.close(() => process.exit(0));
});
