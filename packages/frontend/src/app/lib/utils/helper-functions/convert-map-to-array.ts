export function convertMapToArray<T>(map: Map<string, T> | undefined): T[] | undefined {
  return map ? Array.from(map.values()) : undefined;
}
