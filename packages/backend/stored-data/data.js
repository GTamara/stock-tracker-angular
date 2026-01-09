const stocks = [
    { symbol: 'SBER', name: 'Сбербанк', price: 275.50, change: 2.34, changePercent: 0.86, volume: 4500000 },
    { symbol: 'GAZP', name: 'Газпром', price: 158.20, change: -1.50, changePercent: -0.94, volume: 3200000 },
    { symbol: 'LKOH', name: 'Лукойл', price: 6950.80, change: 45.75, changePercent: 0.66, volume: 890000 },
    { symbol: 'ROSN', name: 'Роснефть', price: 485.30, change: 3.20, changePercent: 0.66, volume: 2100000 },
    { symbol: 'YNDX', name: 'Яндекс', price: 2850.67, change: -15.80, changePercent: -0.55, volume: 760000 },
    { symbol: 'VTBR', name: 'ВТБ', price: 0.0250, change: 0.0005, changePercent: 2.04, volume: 15000000 },
    { symbol: 'TATN', name: 'Татнефть', price: 385.45, change: -2.30, changePercent: -0.59, volume: 1200000 },
    { symbol: 'MGNT', name: 'Магнит', price: 5520.90, change: 25.80, changePercent: 0.47, volume: 450000 },
    { symbol: 'POLY', name: 'Полиметалл', price: 845.15, change: 12.45, changePercent: 1.49, volume: 680000 },
    { symbol: 'MOEX', name: 'Московская Биржа', price: 175.80, change: 0.90, changePercent: 0.51, volume: 950000 }
];

const currencies = [
    { symbol: 'USD/RUB', name: 'Доллар США', price: 89.45, change: 0.23, changePercent: 0.26 },
    { symbol: 'EUR/RUB', name: 'Евро', price: 97.82, change: -0.15, changePercent: -0.15 },
    { symbol: 'CNY/RUB', name: 'Китайский юань', price: 12.45, change: 0.31, changePercent: 0.25 },
    { symbol: 'GBP/RUB', name: 'Фунт стерлингов', price: 113.67, change: 0.08, changePercent: 0.07 },
           {
        symbol: 'TRY/RUB',
        name: 'Турецкая лира',
        price: 2.78,
        change: 0.02,
        changePercent: 0.73
    },
    {
        symbol: 'KZT/RUB',
        name: 'Казахстанский тенге',
        price: 0.19,
        change: 0.001,
        changePercent: 0.53
    },
    {
        symbol: 'BYN/RUB',
        name: 'Белорусский рубль',
        price: 27.85,
        change: 0.05,
        changePercent: 0.18
    },
    {
        symbol: 'HKD/RUB',
        name: 'Гонконгский доллар',
        price: 11.44,
        change: 0.03,
        changePercent: 0.26
    },
    {
        symbol: 'JPY/RUB',
        name: 'Японская иена',
        price: 0.59,
        change: 0.002,
        changePercent: 0.34
    },
    {
        symbol: 'CHF/RUB',
        name: 'Швейцарский франк',
        price: 100.15,
        change: -0.12,
        changePercent: -0.12
    },
    {
        symbol: 'INR/RUB',
        name: 'Индийская рупия',
        price: 1.07,
        change: 0.003,
        changePercent: 0.28
    },
    {
        symbol: 'AED/RUB',
        name: 'Дирхам ОАЭ',
        price: 24.36,
        change: 0.07,
        changePercent: 0.29
    }
];

const commodities = [
    { symbol: 'BRENT', name: 'Нефть Brent', price: 82.45, change: 1.23, changePercent: 1.52, unit: 'баррель' },
    { symbol: 'GOLD', name: 'Золото', price: 1985.60, change: -8.45, changePercent: -0.42, unit: 'тр. унция' },
    { symbol: 'SILVER', name: 'Серебро', price: 23.18, change: 0.34, changePercent: 1.49, unit: 'тр. унция' },
    { symbol: 'NATURALGAS', name: 'Природный газ', price: 2.85, change: -0.12, changePercent: -4.04, unit: 'млн BTU' },
    { symbol: 'COPPER', name: 'Медь', price: 8450.75, change: 125.50, changePercent: 1.51, unit: 'тонна' },
        {
        symbol: 'WTI',
        name: 'Нефть WTI',
        price: 78.20,
        change: 1.15,
        changePercent: 1.49,
        unit: 'баррель'
    },
    {
        symbol: 'PLATINUM',
        name: 'Платина',
        price: 920.45,
        change: 5.60,
        changePercent: 0.61,
        unit: 'тр. унция'
    },
    {
        symbol: 'PALLADIUM',
        name: 'Палладий',
        price: 1050.30,
        change: -15.25,
        changePercent: -1.43,
        unit: 'тр. унция'
    },
    {
        symbol: 'ALUMINUM',
        name: 'Алюминий',
        price: 2250.80,
        change: 32.40,
        changePercent: 1.46,
        unit: 'тонна'
    },
    {
        symbol: 'NICKEL',
        name: 'Никель',
        price: 18500.75,
        change: -220.50,
        changePercent: -1.18,
        unit: 'тонна'
    },
    {
        symbol: 'ZINC',
        name: 'Цинк',
        price: 2480.90,
        change: 18.75,
        changePercent: 0.76,
        unit: 'тонна'
    },
    {
        symbol: 'WHEAT',
        name: 'Пшеница',
        price: 210.45,
        change: 3.20,
        changePercent: 1.54,
        unit: 'бушель'
    },
    {
        symbol: 'CORN',
        name: 'Кукуруза',
        price: 185.60,
        change: -2.10,
        changePercent: -1.12,
        unit: 'бушель'
    },
    {
        symbol: 'SOYBEANS',
        name: 'Соевые бобы',
        price: 1320.75,
        change: 8.45,
        changePercent: 0.64,
        unit: 'бушель'
    },
    {
        symbol: 'SUGAR',
        name: 'Сахар',
        price: 24.18,
        change: 0.35,
        changePercent: 1.47,
        unit: 'фунт'
    },
    {
        symbol: 'COFFEE',
        name: 'Кофе',
        price: 162.80,
        change: -1.25,
        changePercent: -0.76,
        unit: 'фунт'
    },
    {
        symbol: 'COCOA',
        name: 'Какао',
        price: 3800.45,
        change: 125.60,
        changePercent: 3.42,
        unit: 'тонна'
    },
    {
        symbol: 'RUBBER',
        name: 'Каучук',
        price: 1450.30,
        change: 22.15,
        changePercent: 1.55,
        unit: 'тонна'
    },
    {
        symbol: 'LUMBER',
        name: 'Пиломатериалы',
        price: 520.75,
        change: -8.90,
        changePercent: -1.68,
        unit: 'тыс. board feet'
    },
    {
        symbol: 'COTTON',
        name: 'Хлопок',
        price: 86.45,
        change: 0.95,
        changePercent: 1.11,
        unit: 'фунт'
    }
];

const worldIndices = [
    // Северная Америка
    {
        symbol: '^GSPC',
        name: 'S&P 500',
        price: 4874.51,
        change: 18.43,
        changePercent: 0.38,
        region: 'США'
    },
    {
        symbol: '^DJI',
        name: 'Dow Jones',
        price: 37863.80,
        change: 201.45,
        changePercent: 0.53,
        region: 'США'
    },
    {
        symbol: '^IXIC',
        name: 'NASDAQ',
        price: 15310.97,
        change: 31.28,
        changePercent: 0.20,
        region: 'США'
    },
    {
        symbol: '^GSPTSE',
        name: 'TSX Composite',
        price: 21045.22,
        change: -87.64,
        changePercent: -0.41,
        region: 'Канада'
    },

    // Европа
    {
        symbol: '^FTSE',
        name: 'FTSE 100',
        price: 7620.43,
        change: 12.85,
        changePercent: 0.17,
        region: 'Великобритания'
    },
    {
        symbol: '^GDAXI',
        name: 'DAX',
        price: 16904.20,
        change: 68.24,
        changePercent: 0.41,
        region: 'Германия'
    },
    {
        symbol: '^FCHI',
        name: 'CAC 40',
        price: 7437.86,
        change: 25.19,
        changePercent: 0.34,
        region: 'Франция'
    },
    {
        symbol: '^IBEX',
        name: 'IBEX 35',
        price: 10012.30,
        change: -23.45,
        changePercent: -0.23,
        region: 'Испания'
    },
    {
        symbol: '^FTMIB',
        name: 'FTSE MIB',
        price: 30540.18,
        change: 142.67,
        changePercent: 0.47,
        region: 'Италия'
    },

    // Азия
    {
        symbol: '^N225',
        name: 'Nikkei 225',
        price: 36158.02,
        change: 608.14,
        changePercent: 1.71,
        region: 'Япония'
    },
    {
        symbol: '^HSI',
        name: 'Hang Seng',
        price: 15391.79,
        change: -259.73,
        changePercent: -1.66,
        region: 'Гонконг'
    },
    {
        symbol: 'SSC',
        name: 'Shanghai Composite',
        price: 2770.98,
        change: -25.87,
        changePercent: -0.92,
        region: 'Китай'
    },
    {
        symbol: '^BSESN',
        name: 'BSE Sensex',
        price: 71595.49,
        change: 440.33,
        changePercent: 0.62,
        region: 'Индия'
    },
    {
        symbol: '^AXJO',
        name: 'ASX 200',
        price: 7589.40,
        change: 13.22,
        changePercent: 0.17,
        region: 'Австралия'
    },
    {
        symbol: '^KS11',
        name: 'KOSPI',
        price: 2500.65,
        change: 15.46,
        changePercent: 0.62,
        region: 'Южная Корея'
    },

    // Другие регионы
    {
        symbol: '^BVSP',
        name: 'Bovespa',
        price: 127845.32,
        change: 874.21,
        changePercent: 0.69,
        region: 'Бразилия'
    },
    {
        symbol: '^MXX',
        name: 'IPC Mexico',
        price: 57012.45,
        change: -123.78,
        changePercent: -0.22,
        region: 'Мексика'
    },
    {
        symbol: '^TA125',
        name: 'TA-125',
        price: 1894.56,
        change: 8.34,
        changePercent: 0.44,
        region: 'Израиль'
    }
];

const russianIndices = [
    {
        symbol: 'IMOEX',
        name: 'Индекс МосБиржи',
        price: 3220.45,
        change: 14.23,
        changePercent: 0.44,
        region: 'Россия'
    },
    {
        symbol: 'RTSI',
        name: 'Индекс РТС',
        price: 1125.67,
        change: 8.91,
        changePercent: 0.80,
        region: 'Россия'
    },
    {
        symbol: 'RGBITR',
        name: 'RGBI Гос. облигации',
        price: 145.23,
        change: 0.15,
        changePercent: 0.10,
        region: 'Россия'
    },
    {
        symbol: 'MOEXBC',
        name: 'Индекс голубых фишек',
        price: 1678.21,
        change: 5.34,
        changePercent: 0.32,
        region: 'Россия'
    },
    {
        symbol: 'MOEXMM',
        name: 'Индекс широкого рынка',
        price: 4132.11,
        change: 18.45,
        changePercent: 0.45,
        region: 'Россия'
    },
    {
        symbol: 'MOEXIT',
        name: 'Индекс телекоммуникаций',
        price: 1087.90,
        change: 3.21,
        changePercent: 0.30,
        region: 'Россия'
    },
    {
        symbol: 'MOEXFN',
        name: 'Индекс финансов',
        price: 18500.67,
        change: 120.50,
        changePercent: 0.66,
        region: 'Россия'
    },
    {
        symbol: 'MOEXOG',
        name: 'Индекс нефти и газа',
        price: 4250.89,
        change: -25.75,
        changePercent: -0.60,
        region: 'Россия'
    },
    {
        symbol: 'MOEXCH',
        name: 'Индекс потребительского сектора',
        price: 8920.15,
        change: 45.10,
        changePercent: 0.51,
        region: 'Россия'
    },
    {
        symbol: 'RUCBCP',
        name: 'Индекс рублёвых корпоративных облигаций',
        price: 245.67,
        change: 0.89,
        changePercent: 0.36,
        region: 'Россия'
    }
];

const crypto = [
    { symbol: 'BTC/RUB', name: 'Bitcoin', price: 4200000, change: 15000, changePercent: 0.36, volume: 450 },
    { symbol: 'ETH/RUB', name: 'Ethereum', price: 220000, change: -800, changePercent: -0.36, volume: 1200 },
    { symbol: 'USDT/RUB', name: 'Tether', price: 91.5, change: 0.1, changePercent: 0.11, volume: 50000 },
    { symbol: 'BNB/RUB', name: 'Binance Coin', price: 35000, change: 250, changePercent: 0.72, volume: 800 },
    { symbol: 'SOL/RUB', name: 'Solana', price: 8500, change: -120, changePercent: -1.39, volume: 2500 },
    { symbol: 'XRP/RUB', name: 'Ripple', price: 62.4, change: 0.8, changePercent: 1.30, volume: 18000 },
    { symbol: 'ADA/RUB', name: 'Cardano', price: 45.2, change: -0.5, changePercent: -1.09, volume: 9500 },
    { symbol: 'DOGE/RUB', name: 'Dogecoin', price: 8.15, change: 0.25, changePercent: 3.16, volume: 22000 },
    { symbol: 'TON/RUB', name: 'Toncoin', price: 520, change: 15, changePercent: 2.97, volume: 3500 },
    { symbol: 'SHIB/RUB', name: 'Shiba Inu', price: 0.00085, change: 0.00001, changePercent: 1.19, volume: 500000 }
];

const etfs = [
    { symbol: 'FXRB', name: 'FinEx Рос. гос. облигации', price: 1450.50, change: 5.20, changePercent: 0.36 },
    { symbol: 'FXRL', name: 'FinEx Ликвидность', price: 980.75, change: -2.30, changePercent: -0.23 },
    { symbol: 'SBGB', name: 'Сбер - Гос. облигации', price: 1020.40, change: 3.10, changePercent: 0.30 },
    { symbol: 'VTBB', name: 'ВТБ - Гос. облигации', price: 995.60, change: 1.80, changePercent: 0.18 },
    { symbol: 'TBRU', name: 'Тинькофф - MOEX Russia', price: 1850.25, change: 12.45, changePercent: 0.68 },
    { symbol: 'FXGD', name: 'FinEx Золото', price: 3200.80, change: -15.20, changePercent: -0.47 },
    { symbol: 'FXIT', name: 'FinEx IT', price: 4100.90, change: 45.30, changePercent: 1.12 },
    { symbol: 'FXUS', name: 'FinEx USA', price: 5250.60, change: 32.15, changePercent: 0.62 }
];

const bonds = [
    { symbol: 'SU26238', name: 'ОФЗ 26238', price: 98.50, change: 0.15, yield: 8.20, maturity: '15.09.2038' },
    { symbol: 'SU26237', name: 'ОФЗ 26237', price: 101.20, change: -0.30, yield: 7.80, maturity: '22.05.2035' },
    { symbol: 'SU26230', name: 'ОФЗ 26230', price: 99.80, change: 0.25, yield: 8.05, maturity: '18.11.2032' },
    { symbol: 'SU26229', name: 'ОФЗ 26229', price: 102.50, change: 0.40, yield: 7.60, maturity: '30.03.2030' },
    { symbol: 'RU000A105WQ9', name: 'Газпром 002Р', price: 97.30, change: -0.20, yield: 9.10, maturity: '12.12.2029' },
    { symbol: 'RU000A106YV1', name: 'Сбербанк 001Р', price: 101.80, change: 0.35, yield: 8.40, maturity: '25.07.2031' },
    { symbol: 'RU000A107BM7', name: 'РЖД 001Р', price: 96.90, change: 0.10, yield: 9.30, maturity: '14.10.2033' },
    { symbol: 'RU000A107VJ6', name: 'Роснефть 001Р', price: 99.20, change: -0.15, yield: 8.90, maturity: '05.04.2034' }
]

// Данные для отправки
export const FinancialData = {
    stocks,
    currencies,
    commodities,
    worldIndices,
    russianIndices,
    crypto,
    bonds,
    etfs,
};
