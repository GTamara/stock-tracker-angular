import { createServer } from 'http';
import express from 'express';
import cors from 'cors';
import { createPriceWebSocketServer } from './price-websocket-server.js';

// 1. WebSocket сервер на порту 3001 (ТОЛЬКО подключение)
const wsServer = createServer();
createPriceWebSocketServer(wsServer); // Вся логика в отдельном файле

wsServer.listen(3001, () => {
  console.log('🔌 Price WebSocket server on port 3001');
});

// 2. Express сервер на порту 3000 (REST API)
const app = express();
const server = createServer(app);

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    services: {
      prices: 'ws://localhost:3001',
      news: 'ws://localhost:3000/news'
    }
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
