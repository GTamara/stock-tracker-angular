// middleware/session.js
const USER_DATA_MAPPING = {
  'favorites': 'userId',       // /favorites → фильтруем по userId
  'watchlist': 'userId',       // /watchlist → фильтруем по userId
  'portfolio': 'userId',       // /portfolio → фильтруем по userId
  'settings': 'userId',        // /settings → фильтруем по userId
  // 'stocks': null,           // /stocks → общие данные, не фильтруем
  // 'news': null              // /news → общие данные
};

module.exports = function(req, res, next) {
  // 1. Парсим куки
  let userId = null;
  if (req.headers.cookie) {
    const match = req.headers.cookie.match(/user_id=([^;]+)/);
    userId = match ? match[1] : null;
  }
  
  // 2. Создаем пользователя
  if (!userId) {
    userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    res.setHeader('Set-Cookie', 
      `user_id=${userId}; HttpOnly; Max-Age=31536000; Path=/`);
  }
  
  req.userId = userId;
  
  // 3. Определяем тип данных из URL
  const resource = getResourceFromUrl(req.url);
  const filterField = USER_DATA_MAPPING[resource];
  
  // 4. Если это пользовательские данные - фильтруем
  if (filterField) {
    setupFiltering(res, req, userId, filterField, resource);
  }
  
  // 5. Для записи добавляем поле пользователя
  if ((req.method === 'POST' || req.method === 'PUT') && 
      req.body && filterField) {
    req.body[filterField] = userId;
  }
  
  next();
};

function getResourceFromUrl(url) {
  // Из /favorites → favorites
  // Из /favorites/1 → favorites
  const match = url.match(/^\/([^\/\?]+)/);
  return match ? match[1] : null;
}

function setupFiltering(res, req, userId, filterField, resource) {
  console.log(`Filtering ${resource} by ${filterField}=${userId}`);
  
  const originalSend = res.send;
  res.send = function(data) {
    console.log(`Response for ${req.url}:`, 
      typeof data === 'string' ? data.substring(0, 200) : data);
    
    try {
      const jsonData = JSON.parse(data);
      console.log(`Parsed JSON (${resource}):`, 
        Array.isArray(jsonData) ? `Array[${jsonData.length}]` : 'Object');
      
      if (Array.isArray(jsonData)) {
        console.log('First item:', jsonData[0]);
        console.log('Filter field exists?', 
          jsonData[0] ? jsonData[0].hasOwnProperty(filterField) : 'no data');
        
        const filtered = jsonData.filter(item => {
          const matches = item[filterField] === userId;
          console.log(`Item ${item.id}: ${item[filterField]} === ${userId}? ${matches}`);
          return matches;
        });
        
        console.log(`Filtered: ${filtered.length} of ${jsonData.length} items`);
        return originalSend.call(this, JSON.stringify(filtered));
      }
    } catch (e) {
      console.error('Parse error:', e.message);
    }
    
    return originalSend.call(this, data);
  };
}

// module.exports = function(req, res, next) {
//   console.log('=== REQUEST ===');
//   console.log('URL:', req.url);
//   console.log('Method:', req.method);
//   console.log('Cookies header:', req.headers.cookie);
  
//   // Парсим куки вручную
//   let userId = null;
//   if (req.headers.cookie) {
//     const match = req.headers.cookie.match(/user_id=([^;]+)/);
//     if (match) userId = match[1];
//   }
  
//   console.log('Current userId:', userId);
  
//   if (!userId) {
//     userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
//     console.log('Created new userId:', userId);
//     res.setHeader('Set-Cookie', 
//       `user_id=${userId}; HttpOnly; Max-Age=31536000; Path=/`);
//   }
  
//   // Просто добавляем userId к запросу
//   req.userId = userId;
//   console.log('=== END ===\n');
  
//   next();
// };
// module.exports = function (req, res, next) {
//     const cookies = req.headers.cookie || '';
//     const match = cookies.match(/user_id=([^;]+)/);

//     let userId = match ? match[1] : null;

//     if (!userId) {
//         userId = generateUserId();
//         res.setHeader('Set-Cookie',
//             `user_id=${userId}; HttpOnly; Max-Age=${31536000}; Path=/`);
//     }

//     req.userId = userId;
//     next();
// }

// function generateUserId() {
//     return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
// }

// function parseCookies(cookieHeader) {
//   return cookieHeader.split(';').reduce((cookies, pair) => {
//     const [key, value] = pair.trim().split('=');
//     if (key) cookies[key] = value || '';
//     return cookies;
//   }, {});
// }
