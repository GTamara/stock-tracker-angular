import { WebSocketServer } from 'ws';

import * as dataUpdater from './data-updater.js';

export function createPriceWebSocketServer(server) {

    const priceWss = new WebSocketServer({
        server,
        path: '/prices'
    });

    // Храним подписки в памяти (client -> категории)
    const clientSubscriptions = new Map(); // Map<WebSocket, string[]>

    priceWss.on('connection', (ws, req) => {
        console.log('✅ Price WS: Client connected');
        const clientId = Date.now() + Math.random(); // Уникальный ID
        clientSubscriptions.set(ws, []); // Начально пустые подписки

        // Отправляем CONNECTED (заглавными, как в MessageType enum)
        ws.send(JSON.stringify({
            type: 'CONNECTED',
            message: 'Connected',
            timestamp: new Date().toISOString()
        }));

        // Обработка входящих сообщений
        ws.on('message', (rawMessage) => {
            try {
                const message = JSON.parse(rawMessage);
                console.log('📥 Received:', message.type);

                switch (message.type) {
                    case 'SUBSCRIBE_CATEGORIES':
                        handleSubscribeCategories(ws, message);
                        break;

                    case 'SUBSCRIBE_SYMBOLS':
                        handleSubscribeSymbols(ws, message);
                        break;

                    case 'SUBSCRIBE_ALL':
                        handleSubscribeAll(ws);
                        break;

                    case 'UNSUBSCRIBE_ALL':
                        handleUnsubscribeAll(ws);
                        break;

                    case 'PING':
                        ws.send(JSON.stringify({
                            type: 'PONG',
                            timestamp: new Date().toISOString()
                        }));
                        break;
                }
            } catch (error) {
                console.error('❌ Error processing message:', error);
                ws.send(JSON.stringify({
                    type: 'ERROR',
                    error: 'Invalid message format',
                    timestamp: new Date().toISOString()
                }));
            }
        });
        
        // Первоначальные данные
        setTimeout(() => {
            ws.send(JSON.stringify({
                type: 'INITIAL_DATA',
                success: true,
                message: 'Initial data sent',
                timestamp: new Date().toISOString()
            }));
        }, 2000);

        // Обновления каждые 1.5 секунды
        const interval = setInterval(() => {
            
            if (ws.readyState === 1) {
                const subscriptions = clientSubscriptions.get(ws) || [];
                if (subscriptions.length > 0) {
                    // Обновляем данные
                    const updatedData = dataUpdater.generateUpdatedData(subscriptions);
                    // Обновляем глобальные данные для следующих итераций
                    Object.assign(dataUpdater.financialData, updatedData); 
                    ws.send(JSON.stringify({
                        type: 'PRICE_UPDATE',
                        success: true,
                        payload: {
                            data: updatedData,
                        },
                        timestamp: new Date().toISOString()
                    }));

                } else {
                    ws.send(JSON.stringify({
                        type: 'ERROR',
                        error: 'No subscriptions found',
                        timestamp: new Date().toISOString(),
                    }));
                }
                

                
                
            }
        }, 1500);

        ws.on('close', (code, reason) => {
            console.log('📈 Price WebSocket disconnected', code, reason);
            clearInterval(interval);
            clientSubscriptions.delete(ws); // Очищаем подписки

            ws.send(JSON.stringify({
                type: 'DISCONNECTED',
                success: true,
                message: 'Disconnected',
                timestamp: new Date().toISOString()
            }));
        });

        ws.on('error', (error) => {
            console.error('❌ Price WebSocket error:', error);
        });
    });

     // Функции обработчики
    function handleSubscribeCategories(ws, message) {
        const currentCategories = clientSubscriptions.get(ws) || [];
        const newCategories = message.payload?.subscribedCategories || [];
        
        if (newCategories.length === 0) {
            ws.send(JSON.stringify({
                type: 'ERROR',
                error: 'No categories provided',
                timestamp: new Date().toISOString()
            }));
            return;
        }
        const resultCategories = [...currentCategories, ...newCategories];
        
        // Сохраняем подписки
        clientSubscriptions.set(ws, resultCategories);
        
        // Отправляем подтверждение
        ws.send(JSON.stringify({
            type: 'SUBSCRIBED_CATEGORIES',
            payload: {
                subscribedCategories: resultCategories
            },
            success: true,
            timestamp: new Date().toISOString()
        }));
        
        console.log(`📊 Client subscribed to categories:`, resultCategories);
    }

    function handleSubscribeSymbols(ws, message) {
        // TODO: реализовать позже
        console.log('Symbol subscription not implemented yet');
    }
    
    function handleSubscribeAll(ws) {
        const allCategories = Object.keys(financialData);
        clientSubscriptions.set(ws, allCategories);
        
        ws.send(JSON.stringify({
            type: 'SUBSCRIBED_CATEGORIES',
            payload: {
                subscribedCategories: allCategories
            },
            success: true,
            timestamp: new Date().toISOString()
        }));
    }
    
    function handleUnsubscribeAll(ws) {
        clientSubscriptions.set(ws, []);
        ws.send(JSON.stringify({
            type: 'UNSUBSCRIBED',
            message: 'Unsubscribed from all categories',
            success: true,
            timestamp: new Date().toISOString()
        }));
    }

    return priceWss;
}
