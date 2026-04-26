export const tokens = {
  primary:'#4F46E5',
  primaryFg:'#FFFFFF',
  background:'#F9FAFB',
  surface:'#FFFFFF',
  surfaceAlt:'#F3F4F6',
  text:'#1F2937',
  textMuted:'#6B7280',
  accent:'#06B6D4',
  error:'#ef4444',
  success:'#22c55e',
  warning:'#f59e0b',
  border:'#D1D5DB',
  fontFamily:'Inter, system-ui, sans-serif',
  borderRadius:'8px',
  borderRadiusSm:'4px',
  borderRadiusLg:'16px'
} as const;

export type Tokens = typeof tokens;