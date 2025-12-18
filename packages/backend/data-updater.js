import * as data from './data.js';

// Данные для отправки
export const financialData = {
    stocks: data.stocks,
    currencies: data.currencies,
    commodities: data.commodities,
    worldIndices: data.worldIndices,
    russianIndices: data.russianIndices,
    crypto: data.crypto,
    bonds: data.bonds,
    etfs: data.etfs,
};

export function generateUpdatedData(subscriptions) {
    const result = new Map();

    for (const [category, symbols] of subscriptions) {
        const categoryData = financialData[category];
        const instrumentsToUpdate = symbols === 'all' 
            ? categoryData
            : categoryData.filter(i => symbols.has(i.symbol));

        const updatedInstruments = updateInstruments(instrumentsToUpdate, getVolatility(category));

        result.set(
            category, 
            updatedInstruments,
        );
        updateGlobalFinantialData(category, updatedInstruments);
    }
    return result;
}

function updateGlobalFinantialData (category, instruments) {
    const currentInstruments = financialData[category];
    instruments.forEach(instrument => {
        let curInstrument = currentInstruments.find(i => i.symbol === instrument.symbol);
        if (curInstrument) {
            curInstrument = instrument;
        } else {
            console.error(`Can't find instrument ${instrument.symbol} in category ${category}`);
        }
        console.log('curInstrument', curInstrument);
        console.log('instrument', instrument);
    });
}

function getVolatility(category) {
    switch (category) {
        case 'stocks':
            return {
                changeProbability: 0.2,       // 20% акций меняются - видно движение
                maxChangePercent: 0.15        // но изменение маленькое (±0.15%)
            };
        case 'currencies':
            return {
                changeProbability: 0.2,       // 10% валют
                maxChangePercent: 0.05        // еле заметное изменение
            };
        case 'commodities':
            return {
                changeProbability: 0.25,      // Сырье волатильнее
                maxChangePercent: 0.3
            };
        case 'worldIndices':
            return {
                changeProbability: 0.15,
                maxChangePercent: 0.1
            };
        case 'russianIndices':
            return {
                changeProbability: 0.18,
                maxChangePercent: 0.12
            };
        case 'crypto':
            return {
                changeProbability: 0.18,
                maxChangePercent: 0.12
            };
        case 'bonds':
            return {
                changeProbability: 0.18,
                maxChangePercent: 0.12
            };
        case 'etfs':
            return {
                changeProbability: 0.18,
                maxChangePercent: 0.12
            };
        default:
            return {
                changeProbability: 0.18,
                maxChangePercent: 0.12
            };
    }
}

function updateInstruments(instruments, config) {
    
    return instruments.map(instrument => {
        // 1. ВЫБИРАЕМ СЛУЧАЙНЫЕ ИНСТРУМЕНТЫ (а не каждый)
        if (Math.random() > config.changeProbability) {
            return instrument; // Этот инструмент не меняем
        }

        // 2. МАЛЕНЬКОЕ ИЗМЕНЕНИЕ (чаще) или БОЛЬШОЕ (редко)
        let changePercent;
        if (Math.random() < 0.8) {
            // 80% случаев: микро-изменение (±0.05-0.2%)
            changePercent = (Math.random() - 0.5) * 0.4;
        } else {
            // 20% случаев: заметное изменение (±0.3-0.8%)  
            changePercent = (Math.random() - 0.5) * 1.6;
        }

        // 3. ОГРАНИЧИТЬ МАКСИМУМ
        changePercent = Math.max(Math.min(changePercent, config.maxChangePercent), -config.maxChangePercent);

        // 4. ВЫЧИСЛЯЕМ
        const change = (instrument.price * changePercent) / 100;
        const newPrice = instrument.price + change;

        return {
            ...instrument,
            price: Number(newPrice.toFixed(2)),
            change: Number(change.toFixed(2)),
            changePercent: Number(changePercent.toFixed(2))
        };
    });

}
