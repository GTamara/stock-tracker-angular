// Хранение данных:
// Map<WebSocket, Map<категория, 'all' | Set<символ>>>
// ws1 → {
//   'stocks': 'all',
//   'bonds': Set(['SU26238', 'SU26239']),
//   'crypto': Set(['BTC'])
// }
// Храним подписки в памяти (client -> категории)

export const clientSubscriptions = new Map();

// ws1 → {
//   'stocks': 'all',
//   'bonds': Set(['SU26238', 'SU26239']),
//   'crypto': Set(['BTC'])
// }
