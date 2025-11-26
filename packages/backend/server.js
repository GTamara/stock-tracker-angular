import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:4200",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

// Российские акции (голубые фишки)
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

// Функция для обновления цен
function updateStockPrices() {
  Object.keys(stocks).forEach(symbol => {
    const stock = stocks[symbol];
    const changePercent = (Math.random() - 0.5) * 2; // -1% to +1%
    const change = (stock.price * changePercent) / 100;
    
    stock.price = Number((stock.price + change).toFixed(2));
    stock.change = Number(change.toFixed(2));
    stock.changePercent = Number(changePercent.toFixed(2));
  });
}

// REST API для получения списка акций
app.get('/api/stocks', (req, res) => {
  const stockArray = Object.entries(stocks).map(([symbol, data]) => ({
    symbol,
    ...data
  }));
  res.json(stockArray);
});

// REST API для исторических данных
app.get('/api/stocks/:symbol/history', (req, res) => {
  const { symbol } = req.params;
  const currentPrice = stocks[symbol]?.price || 100;
  
  const history = [];
  let price = currentPrice;
  
  // Генерируем 30 дней исторических данных
  for (let i = 30; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    // Имитация изменения цены
    const dailyChange = (Math.random() - 0.5) * 0.02; // -1% to +1%
    price = price * (1 + dailyChange);
    
    history.push({
      date: date.toISOString().split('T')[0],
      price: Number(price.toFixed(2)),
      volume: Math.floor(Math.random() * 1000000)
    });
  }
  
  res.json(history);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// WebSocket логика
io.on('connection', (socket) => {
  console.log('✅ Client connected:', socket.id);
  
  socket.emit('connected', { 
    message: 'Connected to Russian Stocks Tracker API',
    timestamp: new Date().toISOString()
  });
  
  socket.on('subscribe', (symbols) => {
    console.log(`📈 Client ${socket.id} subscribing to:`, symbols);
    socket.join('stocks-updates');
    // Отправляем текущие данные сразу после подписки
    socket.emit('stocks-data', stocks);
  });
  
  socket.on('unsubscribe', (symbols) => {
    console.log(`📉 Client ${socket.id} unsubscribing from:`, symbols);
    socket.leave('stocks-updates');
  });
  
  socket.on('disconnect', () => {
    console.log('❌ Client disconnected:', socket.id);
  });
});

// Имитация реальных обновлений цен каждые 3 секунды
setInterval(() => {
  updateStockPrices();
  io.to('stocks-updates').emit('price-update', stocks);
  console.log('📊 Sent price updates for Russian stocks');
}, 3000);

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📊 WebSocket server ready for connections`);
  console.log(`🏥 Health check available at http://localhost:${PORT}/api/health`);
  console.log(`🇷🇺 Tracking Russian stocks: SBER, GAZP, LKOH, ROSN, YNDX, VTBR, TATN, MGNT, POLY, MOEX`);
});
