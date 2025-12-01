export type Theme = 'light' | 'dark';


export function isTheme(value: string): value is Theme {
  return value === 'light' || value === 'dark';
}
