export function generateUpdatedData(currentData) {
    return {
        stocks: updateInstruments(currentData.stocks, {
            changeProbability: 0.2,       // 20% акций меняются - видно движение
            maxChangePercent: 0.15        // но изменение маленькое (±0.15%)
        }),

        currencies: updateInstruments(currentData.currencies, {
            changeProbability: 0.2,       // 10% валют
            maxChangePercent: 0.05        // еле заметное изменение
        }),

        commodities: updateInstruments(currentData.commodities, {
            changeProbability: 0.25,      // Сырье волатильнее
            maxChangePercent: 0.3
        }),

        worldIndices: updateInstruments(currentData.worldIndices, {
            changeProbability: 0.15,
            maxChangePercent: 0.1
        }),

        russianIndices: updateInstruments(currentData.russianIndices, {
            changeProbability: 0.18,
            maxChangePercent: 0.12
        }),

        crypto: updateInstruments(currentData.crypto, {
            changeProbability: 0.18,
            maxChangePercent: 0.12
        }),

        bonds: updateInstruments(currentData.bonds, {
            changeProbability: 0.18,
            maxChangePercent: 0.12
        }),

        etfs: updateInstruments(currentData.etfs, {
            changeProbability: 0.18,
            maxChangePercent: 0.12
        }),
    };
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
