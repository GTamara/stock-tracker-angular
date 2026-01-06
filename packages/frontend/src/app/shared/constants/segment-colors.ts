export const SEGMENT_COLORS = [
  '#3f51b5', '#2196f3', '#00bcd4', '#4caf50',
  '#ff9800', '#ff5722', '#9c27b0', '#795548',
  '#607d8b', '#e91e63', '#009688', '#8bc34a'
] as const;

export type SegmentColor = typeof SEGMENT_COLORS[number];
