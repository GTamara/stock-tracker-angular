import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { promises as fs } from 'fs';
import { FinancialData } from '../stored-data/data.js';

const DB_FILE = './db.json';

export function createRestServer() {
    const app = express();

    // Middleware
    app.use(cors({
        origin: 'http://localhost:4200',
        credentials: true
    }));
    app.use(express.json());
    app.use(cookieParser());

    app.use(async (req, res, next) => {
        let userId = req.cookies?.user_id;

        if (!userId) {
            userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
            res.cookie('user_id', userId, {
                httpOnly: true,
                maxAge: 31536000000,
                path: '/'
            });
        }

        // Инициализируем пользователя в БД
        const db = await readDatabase();
        if (!db.users[userId]) {
            db.users[userId] = {
                favorites: {
                    stocks: [],
                    currencies: [],
                    commodities: [],
                    russianIndexes: [],
                    worldIndices: [],
                    crypto: [],
                    bonds: [],
                    etfs: []
                },
                subscriptions: {},
                createdAt: new Date().toISOString()
            };
            await writeDatabase(db);
        }

        req.userId = userId;
        req.db = db;
        next();
    });

    // Роуты
    app.get('/api/favorites', (req, res) => {
        const user = req.db.users[req.userId];
        const categories = Object.keys(user.favorites);
        const favorites = user.favorites;
        const payload = {};
        for (const category of categories) {
            if (favorites[category] === 'all') {
                payload[category] = FinancialData[category].map(i => i.symbol);
            } else {
                payload[category] = favorites[category];
            }
        }
        res.json(payload);
    });

    app.post('/api/favorites', async (req, res) => {
        const { category, symbol } = req.body;
        const user = req.db.users[req.userId];
        if (
            user.favorites[category] === 'all' || user.favorites[category].indexOf(symbol) > -1
        ) {
            res.json({
                success: true,
                message: `Symbol ${category} -> ${symbol} is already marked as favorite. Subscribed symbols: ${user.favorites[category]}`,
            });
            return;
        }
        user.favorites[category].push(symbol);
        await writeDatabase(req.db);
        res.json({ success: true });
    });

    app.delete('/api/favorites', async (req, res) => {
        const { category, symbol } = req.body;
        const user = req.db.users[req.userId];

        if (user.favorites[category] === 'all') {
            const categoryAllSymbols = FinancialData[category].map(i => i.symbol);
            const resultSymbols = categoryAllSymbols.filter(s => s !== symbol);
            user.favorites[category] = resultSymbols;
            await writeDatabase(req.db);
        }

        if (user.favorites[category]) {
            const index = user.favorites[category].indexOf(symbol);
            if (index > -1) {
                user.favorites[category].splice(index, 1);
                await writeDatabase(req.db);
            }
        }

        res.setHeader('Content-Type', 'application/json');
        res.json({
            success: true,
            deletedSymbolDescriptor: {
                category,
                symbol
            }
        });
    });

    app.post('/api/favorites/all', async (req, res) => {
        const { category } = req.body;
        const user = req.db.users[req.userId];
        user.favorites[category] = 'all'
        await writeDatabase(req.db);
        res.json({ success: true });
    });

    app.delete('/api/favorites/all', async (req, res) => {
        const { category } = req.body;
        const user = req.db.users[req.userId];
        user.favorites[category] = [];

        await writeDatabase(req.db);

        res.setHeader('Content-Type', 'application/json');

        return res.json({
            success: true,
            deletedCategory: {
                category,
                symbols: FinancialData[category],
            }
        });
    });

    app.get('/api/health', (req, res) => {
        res.json({ status: 'OK', timestamp: new Date().toISOString() });
    });

    // PUT /api/portfolio - сохранить/обновить портфолио
    app.put('/api/portfolio', async (req, res) => {
        const portfolioData = req.body;
        const user = req.db.users[req.userId];

        // Валидация
        if (!portfolioData.name || !portfolioData.assets) {
            return res.status(400).json({
                error: 'Missing required fields: name and assets are required'
            });
        }

        // Проверка суммы процентов
        const totalPercent = portfolioData.assets.reduce((sum, asset) =>
            sum + (asset.targetPercent || 0), 0
        );

        if (Math.abs(totalPercent - 100) > 0.01) {
            return res.status(400).json({
                error: `Total allocation must be 100% (currently ${totalPercent.toFixed(2)}%)`
            });
        }

        const now = new Date().toISOString();

        // Сохраняем портфолио
        user.portfolio = {
            id: user.portfolio?.id || `portfolio_${Date.now()}`,
            ...portfolioData,
            updatedAt: now,
            createdAt: user.portfolio?.createdAt || now
        };

        await writeDatabase(req.db);

        res.json({
            success: true,
            portfolio: user.portfolio,
            message: `Portfolio "${portfolioData.name}" saved successfully`
        });
    });

    // GET /api/portfolio - получить портфолио
    app.get('/api/portfolio', (req, res) => {
        const user = req.db.users[req.userId];

        // Если нет портфолио, создаем дефолтное
        if (!user.portfolio) {
            const response = {
                portfolio: null,
                message: 'No portfolio found',
                success: true,
            };
            return res.json(response);
        }

        res.json({
            success: true,
            portfolio: user.portfolio,
        });
    });

        // GET /api/portfolio - получить портфолио
    app.get('/api/all-instruments-by-categories', (req, res) => {
        const result = {};
        Object.entries(FinancialData).forEach(([category, data]) => {
            result[category] = data.map(i => {
                return {
                    symbol: i.symbol,
                    name: i.name,
                    category,
                }
            });
        })

        res.json(result);
    });

    return app;
}

async function readDatabase() {
    try {
        const data = await fs.readFile(DB_FILE, 'utf8');
        return JSON.parse(data);
    } catch {
        return { users: {} };
    }
}

async function writeDatabase(data) {
    console.log('writeDatabase', data);
    await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2));
}
