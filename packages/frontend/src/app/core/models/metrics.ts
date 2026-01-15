export interface Metric {
  label: string;
  value: string | number;
  change?: number;
  hint?: string;
  icon?: string;
  color?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';
  trend?: 'up' | 'down' | 'neutral';
  error?: boolean;
}
