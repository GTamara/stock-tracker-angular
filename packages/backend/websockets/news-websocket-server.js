import { WebSocketServer } from 'ws';

export function createNewsWebSocketServer(server) {
  const newsWss = new WebSocketServer({ 
    server,
    path: '/news'
  });

  const newsItems = [
    {
      id: 1,
      title: 'Сбербанк объявляет рекордные дивиденды',
      content: 'Совет директоров рекомендовал выплатить дивиденды в размере 50 рублей на акцию.',
      source: 'РИА Новости',
      timestamp: new Date().toISOString(),
      tickers: ['SBER'],
      sentiment: 'positive',
      category: 'dividends'
    },
    {
      id: 2,
      title: 'Нефть Brent обновила максимумы',
      content: 'Цены на нефть марки Brent выросли на 2% после решения ОПЕК+.',
      source: 'Bloomberg',
      timestamp: new Date().toISOString(),
      tickers: ['BRENT'],
      sentiment: 'positive',
      category: 'commodities'
    }
  ];

  // WebSocket логика для новостей
  newsWss.on('connection', (ws) => {
    console.log('📰 News WebSocket client connected');

    ws.send(JSON.stringify({
      type: 'connected',
      message: 'Connected to Financial News Feed',
      timestamp: new Date().toISOString()
    }));

    // Отправляем последние новости при подключении
    ws.send(JSON.stringify({
      type: 'initial-news',
      data: newsItems.slice(-3),
      timestamp: new Date().toISOString()
    }));

    ws.on('message', (data) => {
      try {
        const message = JSON.parse(data.toString());
        
        switch (message.type) {
          case 'subscribe-tickers':
            const tickerNews = newsItems.filter(news => 
              news.tickers.some(ticker => message.tickers.includes(ticker))
            );
            ws.send(JSON.stringify({
              type: 'ticker-news',
              data: tickerNews,
              tickers: message.tickers,
              timestamp: new Date().toISOString()
            }));
            break;

          case 'ping':
            ws.send(JSON.stringify({
              type: 'pong',
              timestamp: new Date().toISOString()
            }));
            break;
        }
      } catch (error) {
        console.error('❌ Error parsing news message:', error);
      }
    });

    ws.on('close', () => {
      console.log('📰 News WebSocket client disconnected');
    });
  });

  // Имитация новых новостей каждые 15 секунд
  setInterval(() => {
    const newNews = {
      id: Date.now(),
      title: `Новость ${newsItems.length + 1}`,
      content: `Актуальная информация о рынке. ${new Date().toLocaleTimeString()}`,
      source: 'Financial News',
      timestamp: new Date().toISOString(),
      tickers: ['SBER', 'GAZP'],
      sentiment: 'neutral',
      category: 'market'
    };

    newsItems.push(newNews);

    // Рассылаем новость всем клиентам
    newsWss.clients.forEach((client) => {
      if (client.readyState === 1) {
        client.send(JSON.stringify({
          type: 'news-update',
          data: newNews,
          timestamp: new Date().toISOString()
        }));
      }
    });

    console.log('📰 Generated new news:', newNews.title);
  }, 15000);

  return newsWss;
}
