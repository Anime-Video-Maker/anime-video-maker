'use strict';

const ratios = new Map([
  ['16:9', [16, 9]], ['9:16', [9, 16]], ['1:1', [1, 1]],
  ['21:9', [7, 3]], ['4:3', [4, 3]], ['3:4', [3, 4]]
]);

function dimensions(width, height) {
  if (![width, height].every(n => Number.isSafeInteger(n) && n > 0)) {
    throw new RangeError('Expected positive integer pixel dimensions');
  }
}

function checkFrame({ width, height, type, size }) {
  dimensions(width, height);
  if (!Number.isSafeInteger(size) || size < 0 || typeof type !== 'string') {
    throw new TypeError('Provide a MIME type and a nonnegative integer size in bytes');
  }
  const issues = [];
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(type.toLowerCase())) issues.push('format');
  if (size === 0) issues.push('empty');
  if (size > 10 * 1024 * 1024) issues.push('file-size');
  if (Math.min(width, height) < 300) issues.push('dimensions');
  if (width / height < 0.4 || width / height > 2.5) issues.push('aspect-ratio');
  if (width * height > 46000000) issues.push('pixel-count');
  return { ok: issues.length === 0, issues };
}

// Center the crop around the chosen point, then slide it inside the source.
function offset(length, crop, focus) {
  return Math.max(0, Math.min(length - crop, Math.round(length * focus - crop / 2)));
}

function planCrop({ width, height, ratio, focusX = 0.5, focusY = 0.5 }) {
  dimensions(width, height);
  if (!ratios.has(ratio)) throw new RangeError('Unsupported aspect ratio');
  if (![focusX, focusY].every(n => Number.isFinite(n) && n >= 0 && n <= 1)) {
    throw new RangeError('Focal coordinates must be between 0 and 1');
  }
  const [w, h] = ratios.get(ratio);
  // Keep both dimensions integral and the requested aspect ratio exact.
  const units = Math.min(Math.floor(width / w), Math.floor(height / h));
  if (units === 0) throw new RangeError('Image too small for an exact crop');
  const cw = units * w;
  const ch = units * h;
  return {
    x: offset(width, cw, focusX), y: offset(height, ch, focusY),
    width: cw, height: ch
  };
}

exports.checkFrame = checkFrame;
exports.planCrop = planCrop;
