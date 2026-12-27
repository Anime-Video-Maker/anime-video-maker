export type AspectRatio = '16:9' | '9:16' | '1:1' | '21:9' | '4:3' | '3:4';
export type FrameIssue = 'format' | 'empty' | 'file-size' | 'dimensions' | 'aspect-ratio' | 'pixel-count';
export interface Dimensions { width: number; height: number }
export interface Frame extends Dimensions {
  /** MIME type of the encoded image. */
  type: string;
  /** Encoded file size in bytes. */
  size: number;
}
export interface CropOptions extends Dimensions {
  ratio: AspectRatio;
  /** Horizontal focal point, from 0 (left) to 1 (right). Defaults to 0.5. */
  focusX?: number;
  /** Vertical focal point, from 0 (top) to 1 (bottom). Defaults to 0.5. */
  focusY?: number;
}
export function checkFrame(frame: Frame): { ok: boolean; issues: FrameIssue[] };
export function planCrop(options: CropOptions): Dimensions & { x: number; y: number };
