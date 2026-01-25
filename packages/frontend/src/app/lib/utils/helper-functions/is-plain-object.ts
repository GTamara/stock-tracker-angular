// eslint-disable-next-line @typescript-eslint/no-unused-vars
function isPlainObject(value: unknown): boolean {
  return value !== null &&
    typeof value === 'object' &&
    value.constructor === Object;
}
