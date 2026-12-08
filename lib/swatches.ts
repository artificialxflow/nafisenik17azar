export interface SwatchStyle {
  hex: string;
  secondaryHex?: string;
  light?: boolean;
}

const SWATCH_MAP: Record<string, SwatchStyle> = {
  'عاجی گرم': { hex: '#F6EFE6', light: true },
  'شامپاینی روشن': { hex: '#F0DEC9', light: true },
  'عاجی استخوانی': { hex: '#F9F5EE', light: true },
  'بژ شنی': { hex: '#DEC8B4' },
  'مشکی مخملی': { hex: '#23151E' },
  'رزگلد شامپاینی': { hex: '#D49A89' },
  'عاجی صدفی': { hex: '#FBF7F5', light: true },
  'مشکی شب': { hex: '#1B1117' },
  'عاجی و طلایی': { hex: '#F5ECE1', secondaryHex: '#D49A89', light: true },
  'مشکی و طلایی': { hex: '#24141D', secondaryHex: '#D49A89' },
  'سفید صدفی': { hex: '#FDFBFA', light: true },
  'صورتی ابریشمی': { hex: '#F9C6D9', light: true },
  'برنزی گرم': { hex: '#A9715B' },
  'زرشکی مخملی': { hex: '#9D174D' },
};

export function getFabricSwatch(colorName: string): SwatchStyle {
  const exact = SWATCH_MAP[colorName.trim()];
  if (exact) return exact;
  if (colorName.includes('صورتی') || colorName.includes('رز')) return { hex: '#F4B6C9', light: true };
  if (colorName.includes('زرشکی') || colorName.includes('عنابی')) return { hex: '#9D174D' };
  if (colorName.includes('مشکی') || colorName.includes('ذغالی')) return { hex: '#23151E' };
  if (colorName.includes('شامپاینی') || colorName.includes('طلایی')) return { hex: '#DFBFA8', light: true };
  if (colorName.includes('سفید') || colorName.includes('عاجی')) return { hex: '#F9F4EE', light: true };
  return { hex: '#D49A89' };
}
