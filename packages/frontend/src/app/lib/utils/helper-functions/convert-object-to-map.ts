import { All } from '../../../core/models/types';

export function convertMapToObject(symbols: Map<string, Set<string> | All>) {
  const obj: Record<string, string[]> = {};
  for (const [key, value] of symbols) {
    obj[key] = Array.from(value); // Set → массив
  }
  return obj;
}

// export function convertObjectToMap(
//   obj: Record<string, string[]>
// ): Map<string, Set<string> | All> {
//   const map = new Map<string, Set<string> | All>();
//   for (const [key, value] of Object.entries(obj)) {
//     map.set(key, new Set(value));
//   }
//   return map;
// }


export function convertObjectToMap<T extends string>(
  obj: Record<string, string[]>
): Map<T, Set<string> | All> {
  const map = new Map<T, Set<string> | All>();
  for (const [key, value] of Object.entries(obj)) {
    map.set(key as T, new Set(value));
  }
  return map;
}
