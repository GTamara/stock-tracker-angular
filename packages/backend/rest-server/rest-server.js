import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { promises as fs } from 'fs';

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

    // Middleware для инициализации пользователя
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
                    russianIndices: [],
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
        res.json(req.db.users[req.userId].favorites);
    });

    app.post('/api/favorites', async (req, res) => {
        const { category, symbol } = req.body;
        const user = req.db.users[req.userId];
        console.log('post', category, symbol, req.userId);
        console.log('post user', user);
        if (user.favorites[category] && !user.favorites[category].includes(symbol)) {
            if (symbol === 'all') {
                user.favorites[category] = 'all';
            } else if (user.favorites[category].indexOf(symbol) === -1) {
                user.favorites[category].push(symbol);
            }
            await writeDatabase(req.db);
        }

        res.json({ success: true });
    });

    app.delete('/api/favorites', async (req, res) => {
        const { category, symbol } = req.body;
        const user = req.db.users[req.userId];

        res.setHeader('Content-Type', 'application/json');

        if (user.favorites[category]) {
            const index = user.favorites[category].indexOf(symbol);
            if (index > -1) {
                user.favorites[category].splice(index, 1);
                await writeDatabase(req.db);
            }
        }

        res.json({ success: true });
    });

    app.get('/api/health', (req, res) => {
        res.json({ status: 'OK', timestamp: new Date().toISOString() });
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
