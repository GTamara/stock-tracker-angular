import { All } from '../../../core/models/types';

export function convertMapToObject(symbols: Map<string, Set<string> | All>) {
  const obj: Record<string, string[]> = {};
  for (const [key, value] of symbols) {
    obj[key] = Array.from(value); // Set → массив
  }
  return obj;
}
