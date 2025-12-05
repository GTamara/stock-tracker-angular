import { WebSocketServer } from 'ws';
import * as data from './data.js';
import * as dataUpdater from './data-updater.js';

// Данные для отправки
const financialData = {
    stocks: data.stocks,
    currencies: data.currencies,
    commodities: data.commodities,
    worldIndices: data.worldIndices,
    russianIndices: data.russianIndices,
    crypto: data.crypto,
    bonds: data.bonds,
    etfs: data.etfs,
};

console.log('📊 Financial data loaded', data.currencies);

export function createPriceWebSocketServer(server) {
    console.log('🔌 Creating Price WebSocket server');

    const priceWss = new WebSocketServer({
        server,
        path: '/prices'
    });

    priceWss.on('connection', (ws, req) => {
        console.log('✅ Price WS: Client connected');

        // Отправляем CONNECTED (заглавными, как в MessageType enum)
        ws.send(JSON.stringify({
            type: 'CONNECTED',
            service: 'price-feed',
            timestamp: new Date().toISOString()
        }));

        // Первоначальные данные
        setTimeout(() => {
            ws.send(JSON.stringify({
                type: 'PRICE_UPDATE',
                data: financialData,
                timestamp: new Date().toISOString()
            }));
        }, 1000);

        // Обновления каждые 3 секунды
        const interval = setInterval(() => {
            if (ws.readyState === 1) {
                // Обновляем данные
                const updatedData = dataUpdater.generateUpdatedData(financialData);

                ws.send(JSON.stringify({
                    type: 'PRICE_UPDATE',
                    data: updatedData,
                    timestamp: new Date().toISOString()
                }));

                // Обновляем глобальные данные для следующих итераций
                Object.assign(financialData, updatedData);
            }
        }, 1500);

        ws.on('close', () => {
            console.log('📈 Price WebSocket client disconnected');
            clearInterval(interval);
        });

        ws.on('error', (error) => {
            console.error('❌ Price WebSocket error:', error);
        });
    });

    return priceWss;
}
