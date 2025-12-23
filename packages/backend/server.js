import { createServer } from 'http';
import { createPriceWebSocketServer } from './websockets/price-websocket-server.js';
import { createRestServer } from './rest-server/rest-server.js';

// 1. WebSocket сервер на порту 3001 (ТОЛЬКО подключение), логика в отдельном файле
const wsServer = createServer();
createPriceWebSocketServer(wsServer);
// ЗАПУСК WebSocket сервера
wsServer.listen(3001, () => {
  console.log('🔌 Price WebSocket server on ws://localhost:3001/prices');
});

const restServer = createRestServer();
restServer.listen(3000, () => {
  console.log('🚀 User Data REST API on http://localhost:3000');
  console.log('   - GET    /api/favorites');
  console.log('   - POST   /api/favorites');
  console.log('   - DELETE /api/favorites');
  console.log('   - GET    /api/health');
});
