export function mergeSets<T>(a: Set<T>, b: Set<T>): Set<T> {
  return new Set([...a, ...b]);
}

export function mergeCollectionsToSet<T>(
  ...collections: (Set<T> | T[] | readonly T[])[]
): Set<T> {
  // flatMap + spread = максимальная лаконичность
  return new Set(collections.flatMap((c) => [...c]));
}
