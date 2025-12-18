export function convertObjectToMap(
  obj: Record<string, string[]>
) /*: Map<string, Set<string> | All> */ {
  const map = new Map(); // <string, Set<string> | All>
  for (const [key, value] of Object.entries(obj)) {
    map.set(key, new Set(value));
  }
  return map;
}
