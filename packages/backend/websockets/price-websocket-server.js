import { WebSocketServer } from 'ws';

import * as dataUpdater from './data-updater.js';
import * as CLIENT_DATA from './client-data.js';
import * as Utils from '../utils/utils.js';
import { FinancialData } from '../stored-data/data.js';

export function createPriceWebSocketServer(server) {

    const priceWss = new WebSocketServer({
        server,
        path: '/ws/prices'
    });

    priceWss.on('connection', (ws, req) => {
        CLIENT_DATA.clientSubscriptions.set(ws, new Map()); // Начально пустые подписки
        console.log('✅ WebSocket client connected');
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
                // console.log('📥 Received:', message);

                switch (message.type) {
                    case 'SUBSCRIBE_CATEGORIES':
                        handleSubscribeCategories(ws, message);
                        sendActualData(ws);
                        break;

                    case 'SUBSCRIBE_SYMBOLS':
                        handleSubscribeSymbols(ws, message);
                        sendActualData(ws);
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
        
        const interval = setInterval(() => {
            if (ws.readyState === 1) {
                const subscriptions = CLIENT_DATA.clientSubscriptions.get(ws);
                if (subscriptions.size > 0) {
                    // Обновляем данные
                    sendActualData(ws);
                    // const updatedData = dataUpdater.generateUpdatedData(subscriptions);
                    
                    // ws.send(JSON.stringify({
                    //     type: 'PRICE_UPDATE',
                    //     success: true,
                    //     payload: {
                    //         data: Utils.convertMapToObject(updatedData),
                    //     },
                    //     timestamp: new Date().toISOString()
                    // }));

                } else {
                    ws.send(JSON.stringify({
                        type: 'ERROR',
                        error: 'No subscriptions found',
                        timestamp: new Date().toISOString(),
                    }));
                    clearInterval(interval);
                }
            }
        }, 1500);

        ws.on('close', (code, reason) => {
            console.log('📈 Price WebSocket disconnected', code, reason);
            clearInterval(interval);
            CLIENT_DATA.clientSubscriptions.delete(ws); // Очищаем подписки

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

    function sendActualData (ws) {
        const subscriptions = CLIENT_DATA.clientSubscriptions.get(ws);
        const updatedData = dataUpdater.generateUpdatedData(subscriptions);
        ws.send(JSON.stringify({
            type: 'PRICE_UPDATE',
            success: true,
            payload: {
                data: Utils.convertMapToObject(updatedData),
            },
            timestamp: new Date().toISOString()
        }));
    }

     // Функции обработчики сообщений
    function handleSubscribeCategories(ws, message) {
        const prevSubscriptions = CLIENT_DATA.clientSubscriptions.get(ws);
        const newCategories = [...new Set(message.payload?.subscribedCategories)];
        
        if (!newCategories || !Array.isArray(newCategories) || newCategories.length === 0) {
            ws.send(JSON.stringify({
                type: 'ERROR',
                error: 'No categories provided',
                timestamp: new Date().toISOString()
            }));
            return;
        }
        const resultSubscriptions = new Map(
            [...prevSubscriptions],
        );

        newCategories.forEach((category) => {
            resultSubscriptions.set(category, 'all');
        });
        
        // Сохраняем подписки
        CLIENT_DATA.clientSubscriptions.set(ws, resultSubscriptions);
        
        // Отправляем подтверждение
        ws.send(JSON.stringify({
            type: 'SUBSCRIBED_CATEGORIES',
            payload: {
                subscribedCategories: Array.from(resultSubscriptions.keys()),
            },
            success: true,
            timestamp: new Date().toISOString()
        }));
        
        console.log(`📊 Client subscribed to categories:`, resultSubscriptions);
    }

    function handleSubscribeSymbols(ws, message) {
        const prevSubscriptions = CLIENT_DATA.clientSubscriptions.get(ws);

        if (!prevSubscriptions) {
            ws.send(JSON.stringify({
                type: 'ERROR',
                error: 'Client not found',
                timestamp: new Date().toISOString()
            }));
            return;
        }

        const newSubscriptions = Utils.convertObjectToMap(message.payload?.symbols);
        if (!newSubscriptions || Utils.isPlainObject(newSubscriptions)) {
            ws.send(JSON.stringify({
                type: 'ERROR',
                error: 'No symbols provided',
                timestamp: new Date().toISOString()
            }));
            return;
        }
        
        const resultSubscriptions = new Map(
            [...prevSubscriptions],
        );

        for (const [category, symbols] of newSubscriptions) {
            const currentSymbols = resultSubscriptions.get(category);

            if (!Array.isArray(symbols) && !(symbols instanceof Set)) {
                ws.send(JSON.stringify({
                    type: 'ERROR',
                    error: 'Invalid symbols format for category ' + category + ': ' + symbols,
                    timestamp: new Date().toISOString()
                }));
                continue;
            }

            if (!!currentSymbols) {
                resultSubscriptions.set(category, new Set([...currentSymbols, ...symbols]));
            } else {
                resultSubscriptions.set(category, new Set([...symbols]));
            }
        }
        
        // Сохраняем подписки
        CLIENT_DATA.clientSubscriptions.set(ws, resultSubscriptions);

         ws.send(JSON.stringify({
            type: 'SUBSCRIBED_SYMBOLS',
            payload: {
                subscribedSymbols: Array.from(resultSubscriptions),
            },
            success: true,
            timestamp: new Date().toISOString(),
        }));
        
        console.log(`📊 Client subscribed to symbols:`, resultSubscriptions);
    }
    
    function handleSubscribeAll(ws) {
        const allCategories = Object.keys(FinancialData);
        const mapWithAll = new Map(allCategories.map((category) => [category, 'all']));
        CLIENT_DATA.clientSubscriptions.set(ws, mapWithAll);
        // console.log(`📊 Client subscribed to all categories:`, CLIENT_DATA.clientSubscriptions.get(ws));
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
        CLIENT_DATA.clientSubscriptions.set(ws, new Map());
        ws.send(JSON.stringify({
            type: 'UNSUBSCRIBED',
            message: 'Unsubscribed from all categories',
            success: true,
            timestamp: new Date().toISOString()
        }));
    }

    return priceWss;
}
