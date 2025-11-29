import express from 'express';
import http from 'http';
import { WebSocketServer } from 'ws';
import cors from 'cors';

const app = express();
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

app.use(cors());
app.use(express.json());

const stocks = {
  'SBER': { 
    price: 275.50, 
    name: 'Сбербанк',
    change: 2.34,
    changePercent: 0.86
  },
  'GAZP': { 
    price: 158.20, 
    name: 'Газпром',
    change: -1.50,
    changePercent: -0.94
  },
  'LKOH': { 
    price: 6950.80, 
    name: 'Лукойл',
    change: 45.75,
    changePercent: 0.66
  },
  'ROSN': { 
    price: 485.30, 
    name: 'Роснефть',
    change: 3.20,
    changePercent: 0.66
  },
  'YNDX': { 
    price: 2850.67, 
    name: 'Яндекс',
    change: -15.80,
    changePercent: -0.55
  },
  'VTBR': { 
    price: 0.0250, 
    name: 'ВТБ',
    change: 0.0005,
    changePercent: 2.04
  },
  'TATN': { 
    price: 385.45, 
    name: 'Татнефть',
    change: -2.30,
    changePercent: -0.59
  },
  'MGNT': { 
    price: 5520.90, 
    name: 'Магнит',
    change: 25.80,
    changePercent: 0.47
  },
  'POLY': { 
    price: 845.15, 
    name: 'Полиметалл',
    change: 12.45,
    changePercent: 1.49
  },
  'MOEX': { 
    price: 175.80, 
    name: 'Московская Биржа',
    change: 0.90,
    changePercent: 0.51
  }
};

// REST API
app.get('/api/stocks', (req, res) => {
  const stockArray = Object.entries(stocks).map(([symbol, data]) => ({
    symbol,
    ...data
  }));
  res.json(stockArray);
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// WebSocket логика
wss.on('connection', (ws) => {
  console.log('✅ WebSocket client connected');

  ws.send(JSON.stringify({
    type: 'connected',
    message: 'Connected to Russian Stocks Tracker',
    timestamp: new Date().toISOString()
  }));

  ws.send(JSON.stringify({
    type: 'stocks-data',
    data: stocks
  }));

  ws.on('message', (data) => {
    try {
      const message = JSON.parse(data.toString());
      console.log('📨 Received message:', message);

      if (message.type === 'subscribe') {
        ws.send(JSON.stringify({
          type: 'subscribed',
          symbols: message.symbols
        }));
      }
    } catch (error) {
      console.error('Error parsing message:', error);
    }
  });

  ws.on('close', () => {
    console.log('❌ WebSocket client disconnected');
  });
});

// Обновление цен
setInterval(() => {
  Object.keys(stocks).forEach(symbol => {
    const stock = stocks[symbol];
    const changePercent = (Math.random() - 0.5) * 2;
    const change = (stock.price * changePercent) / 100;
    stock.price = Number((stock.price + change).toFixed(2));
    stock.change = Number(change.toFixed(2));
    stock.changePercent = Number(changePercent.toFixed(2));
  });

  wss.clients.forEach((client) => {
    if (client.readyState === 1) { // WebSocket.OPEN
      client.send(JSON.stringify({
        type: 'price-update',
        data: stocks,
        timestamp: new Date().toISOString()
      }));
    }
  });
  
//   console.log('📊 Sent price updates');
}, 3000);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
