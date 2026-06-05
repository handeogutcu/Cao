/**
 * Generates assets/cao-logo.figma.svg — outlined paths for Figma.
 * Layout matches BrandWordmark (md / 32px) + cao-logo.svg star placement.
 */
import fs from 'node:fs';
import path from 'node:path';
import opentype from 'opentype.js';

const FONT_BOLD_CANDIDATES = [
  'C:\\Windows\\Fonts\\segoeuib.ttf',
  'C:\\Windows\\Fonts\\arialbd.ttf',
  'C:\\Windows\\Fonts\\SF-Pro-Display-Bold.otf',
];

const FONT_SYMBOL_CANDIDATES = [
  'C:\\Windows\\Fonts\\seguisym.ttf',
  'C:\\Windows\\Fonts\\segoeuisl.ttf',
];

function loadFont(candidates, label) {
  const fontPath = candidates.find((candidate) => fs.existsSync(candidate));
  if (!fontPath) {
    throw new Error(`No ${label} font found. Tried: ${candidates.join(', ')}`);
  }
  const parsed = opentype.parse(fs.readFileSync(fontPath));
  if (!parsed?.getPath) {
    throw new Error(`Failed to parse ${label} font: ${fontPath}`);
  }
  return { font: parsed, fontPath };
}

const { font, fontPath } = loadFont(FONT_BOLD_CANDIDATES, 'bold letter');
const { font: fontSymbol, fontPath: symbolFontPath } = loadFont(
  FONT_SYMBOL_CANDIDATES,
  'symbol (✦)',
);

/** BrandWordmark md — keep in sync with BrandWordmark.tsx */
const WORDMARK_SIZE = 32;
const BASELINE_Y = 30;
const ACCENT_SIZE_RATIO = 0.3;
const ACCENT_PADDING_RATIO = 0.95;
const ACCENT_OFFSET_X_RATIO = 0.06;
const ACCENT_OFFSET_Y_RATIO = -0.03;
const LETTER_GAP_RATIO = 0.0625;

const LETTER_C_X = 0;
const LETTER_A_X = 21;
const LETTER_O_X = 39;

function letterPath(char, x, y, size) {
  return font.getPath(char, x, y, size).toPathData(2);
}

function glyphPathAtVisualCenter(
  targetFont,
  char,
  centerX,
  centerY,
  size,
  initialBaseline = BASELINE_Y,
) {
  const probe = targetFont.getPath(char, 0, initialBaseline, size);
  const bbox = probe.getBoundingBox();
  const x = centerX - (bbox.x1 + bbox.x2) / 2;
  const baselineY = initialBaseline + (centerY - (bbox.y1 + bbox.y2) / 2);
  return targetFont.getPath(char, x, baselineY, size).toPathData(2);
}

const pathC = letterPath('C', LETTER_C_X, BASELINE_Y, WORDMARK_SIZE);
const cBbox = font.getPath('C', LETTER_C_X, BASELINE_Y, WORDMARK_SIZE).getBoundingBox();

const accentSize = WORDMARK_SIZE * ACCENT_SIZE_RATIO;
const accentPaddingTop = accentSize * ACCENT_PADDING_RATIO;
const starCenterX = (cBbox.x1 + cBbox.x2) / 2 + WORDMARK_SIZE * ACCENT_OFFSET_X_RATIO;
/** Matches BrandWordmark: accentWrap at top of letterC + center + translateY */
const starCenterY =
  cBbox.y1 - accentPaddingTop + accentSize / 2 + WORDMARK_SIZE * ACCENT_OFFSET_Y_RATIO;

const pathStar = glyphPathAtVisualCenter(
  fontSymbol,
  '\u2726',
  starCenterX,
  starCenterY,
  accentSize,
);
const pathA = letterPath('a', LETTER_A_X, BASELINE_Y, WORDMARK_SIZE);
const pathO = letterPath('o', LETTER_O_X, BASELINE_Y, WORDMARK_SIZE);

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -8 62 48" fill="none" width="124" height="96">
  <defs>
    <linearGradient id="gradAccent" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#12B5FF"/>
      <stop offset="100%" stop-color="#258CFF"/>
    </linearGradient>
    <linearGradient id="gradC" x1="50%" y1="0%" x2="50%" y2="100%">
      <stop offset="0%" stop-color="#12B5FF"/>
      <stop offset="50%" stop-color="#258CFF"/>
      <stop offset="100%" stop-color="#4D5DFF"/>
    </linearGradient>
    <linearGradient id="gradA" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#4D5DFF"/>
      <stop offset="100%" stop-color="#A61BFF"/>
    </linearGradient>
    <linearGradient id="gradO" x1="0%" y1="50%" x2="100%" y2="50%">
      <stop offset="0%" stop-color="#A61BFF"/>
      <stop offset="100%" stop-color="#D000FF"/>
    </linearGradient>
  </defs>
  <g id="cao-wordmark" fill-rule="nonzero">
    <g id="letter-c-group">
      <path id="letter-c" d="${pathC}" fill="url(#gradC)"/>
      <path id="accent-star" d="${pathStar}" fill="url(#gradAccent)"/>
    </g>
    <path id="letter-a" d="${pathA}" fill="url(#gradA)"/>
    <path id="letter-o" d="${pathO}" fill="url(#gradO)"/>
  </g>
</svg>
`;

const outPath = path.join(process.cwd(), 'assets', 'cao-logo.figma.svg');
fs.writeFileSync(outPath, svg, 'utf8');
console.log(`Wrote ${outPath}`);
console.log(`Letter font: ${fontPath}`);
console.log(`Symbol font: ${symbolFontPath}`);
console.log(`Star center: (${starCenterX.toFixed(2)}, ${starCenterY.toFixed(2)}), size: ${accentSize.toFixed(2)}`);
console.log(`Letter gap: ${(WORDMARK_SIZE * LETTER_GAP_RATIO).toFixed(2)}px`);
