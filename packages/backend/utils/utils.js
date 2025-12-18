export function convertObjectToMap(
  obj //: Record<string, string[]>
) /*: Map<string, Set<string> | All> */ {
  const map = new Map(); // <string, Set<string> | All>
  for (const [key, value] of Object.entries(obj)) {
    map.set(key, new Set(value));
  }
  return map;
}

export function convertMapToObject(symbols) /*: Record<string, string[]> */ {
  const obj = {};
  for (const [key, value] of symbols) {
    obj[key] = Array.from(value); // Set → массив
  }
  return obj;
}

export function isPlainObject(value) {
  return value !== null &&
    typeof value === 'object' &&
    value.constructor === Object;
}

