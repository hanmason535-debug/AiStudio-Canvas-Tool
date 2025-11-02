
export type SupportedLanguage = 'en' | 'es' | 'hi' | 'gu' | 'mr';

export interface User {
  email: string;
}

export interface ImageFile {
  id: string;
  name: string;
  file: File;
  width_px: number;
  height_px: number;
  dpi: number;
  color_space: 'sRGB' | 'AdobeRGB' | 'CMYK';
  url: string;
  edits: EditOp[];
}

export type EditOp =
  | { type: 'crop'; x: number; y: number; width: number; height: number; unit: 'px' | 'mm' }
  | { type: 'resize'; width: number; height: number; unit: 'mm' | 'px' }
  | { type: 'bleed'; mm: number }
  | { type: 'adjust'; brightness?: number; contrast?: number; saturation?: number; sharpen?: number }
  | { type: 'bgRemove' }
  | { type: 'text'; text: string; x: number; y: number; font: string; size_pt: number; color_hex: string }
  | { type: 'previewCmyk' };

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
