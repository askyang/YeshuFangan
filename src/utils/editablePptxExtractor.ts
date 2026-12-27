import type PptxGenJS from 'pptxgenjs';
import {
  captureSlideElement,
  EXPORT_BASE_HEIGHT,
  EXPORT_BASE_WIDTH,
  type ExportQuality,
} from './deckExporter';
import type { SlideMeta } from '../data/deckData';

export const PPTX_WIDTH_IN = 13.333333;
export const PPTX_HEIGHT_IN = 7.5;

const FONT_FAMILY_CJK = 'Microsoft YaHei';
const FONT_SIZE_CALIBRATION = 0.94;

export interface ExtractedTextRun {
  text: string;
  color: string;
  transparency: number;
  fontSizePt: number;
  bold: boolean;
  italic: boolean;
  fontFace: string;
  breakLine?: boolean;
}

export interface ExtractedTextBox {
  x: number;
  y: number;
  w: number;
  h: number;
  align: 'left' | 'center' | 'right';
  valign: 'top' | 'middle' | 'bottom';
  lineSpacingPt?: number;
  isSingleLine: boolean;
  runs: ExtractedTextRun[];
}

export interface ExtractedImageItem {
  x: number;
  y: number;
  w: number;
  h: number;
  dataUrl: string;
}

export interface EditableSlideBundle {
  slide: SlideMeta;
  backgroundDataUrl: string;
  images: ExtractedImageItem[];
  textBoxes: ExtractedTextBox[];
  speakerNote: string;
}

// Reusable 1x1 Canvas2D context to convert ANY CSS color (including Tailwind v4 oklch/oklab/color-mix)
// into exact 8-bit sRGB hex + PowerPoint transparency (0-100).
let sharedColorCtx: CanvasRenderingContext2D | null = null;

function getColorCtx(): CanvasRenderingContext2D | null {
  if (!sharedColorCtx) {
    const c = document.createElement('canvas');
    c.width = 1;
    c.height = 1;
    sharedColorCtx = c.getContext('2d', { willReadFrequently: true });
  }
  return sharedColorCtx;
}

export function cssColorToPptx(cssColor: string): { hex: string; transparency: number } {
  const ctx = getColorCtx();
  if (!ctx || !cssColor || cssColor === 'transparent' || cssColor === 'none') {
    return { hex: '22284E', transparency: 0 };
  }

  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = '#000000';
  ctx.fillStyle = cssColor;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  const hex = [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
  const transparency = Math.max(0, Math.min(99, Math.round((1 - a / 255) * 100)));
  return { hex, transparency };
}

function pxToInX(px: number): number {
  return Number(((px / EXPORT_BASE_WIDTH) * PPTX_WIDTH_IN).toFixed(4));
}

function pxToInY(px: number): number {
  return Number(((px / EXPORT_BASE_HEIGHT) * PPTX_HEIGHT_IN).toFixed(4));
}

function pxToPt(px: number, calibrate = true): number {
  const factor = calibrate ? FONT_SIZE_CALIBRATION : 1;
  return Math.max(6.5, Number((px * 0.75 * factor).toFixed(1)));
}

function parseLineHeightPx(cs: CSSStyleDeclaration, fontSizePx: number): number {
  const raw = cs.lineHeight;
  if (!raw || raw === 'normal') {
    return fontSizePx * 1.3;
  }
  const num = parseFloat(raw);
  if (Number.isNaN(num)) {
    return fontSizePx * 1.3;
  }
  return num;
}

function isHiddenElement(el: Element): boolean {
  if (el instanceof HTMLElement && el.classList.contains('no-print')) {
    return true;
  }
  const cs = window.getComputedStyle(el);
  if (cs.display === 'none' || cs.visibility === 'hidden') {
    return true;
  }
  const opacity = parseFloat(cs.opacity);
  if (!Number.isNaN(opacity) && opacity < 0.05) {
    return true;
  }
  return false;
}

function isInsideDecorativeBackdrop(el: Element, root: HTMLElement): boolean {
  let curr: Element | null = el;
  while (curr && curr !== root) {
    if (
      curr.getAttribute('aria-hidden') === 'true' &&
      (curr.tagName.toLowerCase() === 'svg' ||
        window.getComputedStyle(curr).pointerEvents === 'none')
    ) {
      return true;
    }
    curr = curr.parentElement;
  }
  return false;
}

function rectsIntersect(a: DOMRect, b: DOMRect, minOverlapPx = 4): boolean {
  const overlapW = Math.min(a.right, b.right) - Math.max(a.left, b.left);
  const overlapH = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
  return overlapW > minOverlapPx && overlapH > minOverlapPx;
}

/**
 * Checks whether an <img> has a visible overlay sibling (like gradient scrims, corner badges,
 * or CAD interactive hotspots) stacked on top of it inside its positioned container.
 * When true, we keep the <img> in Layer 1 (Background) so overlays never get buried beneath Layer 2.
 */
function hasVisualOverlayOnImage(img: HTMLImageElement, root: HTMLElement): boolean {
  const imgRect = img.getBoundingClientRect();
  let container: HTMLElement | null = img.parentElement;
  let hops = 0;

  while (container && container !== root && hops < 3) {
    const cs = window.getComputedStyle(container);
    if (cs.position === 'relative' || cs.position === 'absolute') {
      const children = Array.from(container.children);
      for (const child of children) {
        if (child === img || child.contains(img)) continue;
        if (isHiddenElement(child)) continue;
        const childCs = window.getComputedStyle(child);
        if (childCs.position === 'absolute' || childCs.position === 'fixed') {
          const childRect = child.getBoundingClientRect();
          if (rectsIntersect(imgRect, childRect, 6)) {
            return true;
          }
        }
      }
      break;
    }
    container = container.parentElement;
    hops += 1;
  }

  return false;
}

function parseObjectPositionPercent(raw: string): [number, number] {
  const parts = raw.trim().split(/\s+/);
  const parseAxis = (token: string | undefined, fallback: number): number => {
    if (!token) return fallback;
    if (token === 'left' || token === 'top') return 0;
    if (token === 'center') return 0.5;
    if (token === 'right' || token === 'bottom') return 1;
    if (token.endsWith('%')) {
      const val = parseFloat(token);
      return Number.isNaN(val) ? fallback : val / 100;
    }
    return fallback;
  };
  return [parseAxis(parts[0], 0.5), parseAxis(parts[1], 0.5)];
}

function getEffectiveBorderRadiusPx(img: HTMLImageElement, root: HTMLElement): number {
  let maxRadius = parseFloat(window.getComputedStyle(img).borderTopLeftRadius) || 0;
  const imgRect = img.getBoundingClientRect();
  let parent = img.parentElement;
  let hops = 0;

  while (parent && parent !== root && hops < 2) {
    const cs = window.getComputedStyle(parent);
    if (cs.overflow === 'hidden' || cs.overflowX === 'hidden' || cs.overflowY === 'hidden') {
      const pRect = parent.getBoundingClientRect();
      // If parent tightly wraps the image, inherit its corner clipping
      if (
        Math.abs(pRect.width - imgRect.width) <= 6 &&
        Math.abs(pRect.height - imgRect.height) <= 6
      ) {
        const pr = parseFloat(cs.borderTopLeftRadius) || 0;
        if (pr > maxRadius) maxRadius = pr;
      }
    }
    parent = parent.parentElement;
    hops += 1;
  }

  return maxRadius;
}

/**
 * Renders an <img> onto a high-DPI canvas honoring exact CSS object-fit, object-position,
 * and border-radius clipping so the extracted PowerPoint image NEVER stretches or deforms.
 */
function renderCroppedImageDataUrl(
  img: HTMLImageElement,
  renderedW: number,
  renderedH: number,
  borderRadiusPx: number,
  scale: number
): string | null {
  if (!img.naturalWidth || !img.naturalHeight || renderedW < 2 || renderedH < 2) {
    return null;
  }

  const cs = window.getComputedStyle(img);
  const objectFit = cs.objectFit || 'fill';
  const [posX, posY] = parseObjectPositionPercent(cs.objectPosition || '50% 50%');

  const cw = Math.max(2, Math.round(renderedW * scale));
  const ch = Math.max(2, Math.round(renderedH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const radius = Math.min(borderRadiusPx * scale, cw / 2, ch / 2);
  if (radius > 0.5) {
    ctx.beginPath();
    ctx.moveTo(radius, 0);
    ctx.arcTo(cw, 0, cw, ch, radius);
    ctx.arcTo(cw, ch, 0, ch, radius);
    ctx.arcTo(0, ch, 0, 0, radius);
    ctx.arcTo(0, 0, cw, 0, radius);
    ctx.closePath();
    ctx.clip();
  }

  const nw = img.naturalWidth;
  const nh = img.naturalHeight;
  const imgRatio = nw / nh;
  const boxRatio = cw / ch;

  let dx = 0;
  let dy = 0;
  let dw = cw;
  let dh = ch;

  if (objectFit === 'cover') {
    if (imgRatio > boxRatio) {
      dh = ch;
      dw = ch * imgRatio;
      dx = (cw - dw) * posX;
      dy = 0;
    } else {
      dw = cw;
      dh = cw / imgRatio;
      dx = 0;
      dy = (ch - dh) * posY;
    }
  } else if (objectFit === 'contain' || objectFit === 'scale-down') {
    if (imgRatio > boxRatio) {
      dw = cw;
      dh = cw / imgRatio;
      dx = 0;
      dy = (ch - dh) * posY;
    } else {
      dh = ch;
      dw = ch * imgRatio;
      dx = (cw - dw) * posX;
      dy = 0;
    }
  }

  try {
    ctx.drawImage(img, dx, dy, dw, dh);
    const needsAlpha =
      radius > 0.5 ||
      objectFit === 'contain' ||
      objectFit === 'scale-down' ||
      img.src.toLowerCase().includes('.png') ||
      img.src.toLowerCase().includes('.svg');

    return needsAlpha ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', 0.94);
  } catch {
    return null;
  }
}

const INLINE_PHRASING_TAGS = new Set([
  'SPAN',
  'STRONG',
  'B',
  'EM',
  'I',
  'CODE',
  'SMALL',
  'SUB',
  'SUP',
  'MARK',
  'A',
  'BR',
]);

function hasVisibleBoxDecoration(cs: CSSStyleDeclaration): boolean {
  const bg = cs.backgroundColor;
  if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') {
    const { transparency } = cssColorToPptx(bg);
    if (transparency < 95) return true;
  }
  const borderW =
    (parseFloat(cs.borderTopWidth) || 0) +
    (parseFloat(cs.borderRightWidth) || 0) +
    (parseFloat(cs.borderBottomWidth) || 0) +
    (parseFloat(cs.borderLeftWidth) || 0);
  if (borderW > 0.5) return true;
  const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
  if (padX > 6) return true;
  return false;
}

/**
 * Returns true if `el` is a cohesive text flow block whose children are exclusively
 * plain inline text runs (e.g. `<p><span class="text-orange font-bold">核心结论：</span>...</p>`),
 * so it can become ONE multi-styled editable PowerPoint textbox instead of fragmented pieces.
 */
function isPureInlineFlowBlock(el: HTMLElement): boolean {
  const cs = window.getComputedStyle(el);
  if (
    cs.display.includes('flex') ||
    cs.display.includes('grid') ||
    cs.display === 'table' ||
    cs.display === 'table-row' ||
    cs.display === 'table-row-group' ||
    cs.display === 'table-header-group'
  ) {
    return false;
  }

  let hasAnyText = false;
  const checkChildren = (parent: Element): boolean => {
    for (const child of Array.from(parent.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) {
        if ((child.nodeValue || '').trim().length > 0) {
          hasAnyText = true;
        }
        continue;
      }
      if (child.nodeType !== Node.ELEMENT_NODE) continue;
      const childEl = child as Element;
      if (isHiddenElement(childEl)) continue;

      const tag = childEl.tagName.toUpperCase();
      if (tag === 'BR') continue;
      if (!INLINE_PHRASING_TAGS.has(tag)) return false;

      const childCs = window.getComputedStyle(childEl);
      if (
        childCs.display !== 'inline' ||
        childCs.position === 'absolute' ||
        childCs.position === 'fixed' ||
        hasVisibleBoxDecoration(childCs)
      ) {
        return false;
      }

      if (!checkChildren(childEl)) return false;
    }
    return true;
  };

  return checkChildren(el) && hasAnyText;
}

function hasVisibleChildElements(el: HTMLElement): boolean {
  for (const child of Array.from(el.children)) {
    if (child.tagName.toUpperCase() === 'BR') continue;
    if (isHiddenElement(child)) continue;
    return true;
  }
  return false;
}

function normalizeInlineText(raw: string): string {
  return raw.replace(/\s+/g, ' ');
}

function collectStyledRuns(el: HTMLElement): ExtractedTextRun[] {
  const runs: ExtractedTextRun[] = [];

  const traverse = (node: Node, styleSource: Element) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const normalized = normalizeInlineText(node.nodeValue || '');
      if (!normalized) return;

      const cs = window.getComputedStyle(styleSource);
      const { hex, transparency } = cssColorToPptx(cs.color);
      const fontSizePx = parseFloat(cs.fontSize) || 12;
      const weight = parseInt(cs.fontWeight, 10) || 400;

      runs.push({
        text: normalized,
        color: hex,
        transparency,
        fontSizePt: pxToPt(fontSizePx),
        bold: weight >= 600,
        italic: cs.fontStyle === 'italic',
        fontFace: FONT_FAMILY_CJK,
      });
      return;
    }

    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const childEl = node as Element;
    if (isHiddenElement(childEl)) return;

    if (childEl.tagName.toUpperCase() === 'BR') {
      if (runs.length > 0) {
        runs[runs.length - 1].breakLine = true;
      }
      return;
    }

    for (const grand of Array.from(childEl.childNodes)) {
      traverse(grand, childEl);
    }
  };

  for (const child of Array.from(el.childNodes)) {
    traverse(child, el);
  }

  // Trim leading/trailing whitespace on outer boundaries cleanly
  if (runs.length > 0) {
    runs[0].text = runs[0].text.replace(/^\s+/, '');
    runs[runs.length - 1].text = runs[runs.length - 1].text.replace(/\s+$/, '');
  }

  return runs.filter((r) => r.text.length > 0 || r.breakLine);
}

function resolveAlignment(el: Element): 'left' | 'center' | 'right' {
  const cs = window.getComputedStyle(el);
  const ta = cs.textAlign;
  if (ta === 'center' || ta === '-webkit-center') return 'center';
  if (ta === 'right' || ta === 'end') return 'right';

  // If element is a single centered flex/grid box
  if (cs.display.includes('flex') || cs.display.includes('grid')) {
    if (cs.justifyContent === 'center') return 'center';
    if (cs.justifyContent === 'flex-end' || cs.justifyContent === 'end') return 'right';
  }
  return 'left';
}

function extractHtmlTextBox(
  el: HTMLElement,
  slideRect: DOMRect
): ExtractedTextBox | null {
  const runs = collectStyledRuns(el);
  if (runs.length === 0) return null;

  const fullText = runs.map((r) => r.text).join('').trim();
  if (!fullText) return null;

  const rect = el.getBoundingClientRect();
  if (rect.width < 1 || rect.height < 1) return null;
  if (
    rect.right <= slideRect.left ||
    rect.left >= slideRect.right ||
    rect.bottom <= slideRect.top ||
    rect.top >= slideRect.bottom
  ) {
    return null;
  }

  const cs = window.getComputedStyle(el);
  const fontSizePx = parseFloat(cs.fontSize) || 12;
  const lineHeightPx = parseLineHeightPx(cs, fontSizePx);

  const padL = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.borderLeftWidth) || 0);
  const padR = (parseFloat(cs.paddingRight) || 0) + (parseFloat(cs.borderRightWidth) || 0);
  const padT = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.borderTopWidth) || 0);
  const padB = (parseFloat(cs.paddingBottom) || 0) + (parseFloat(cs.borderBottomWidth) || 0);

  const contentLeft = rect.left - slideRect.left + padL;
  const contentTop = rect.top - slideRect.top + padT;
  const contentW = Math.max(4, rect.width - padL - padR);
  const contentH = Math.max(4, rect.height - padT - padB);

  // Measure tight rendered text range to detect true 1-line vs multi-line geometry
  const range = document.createRange();
  range.selectNodeContents(el);
  const rangeRect = range.getBoundingClientRect();

  const hasExplicitBreak = runs.some((r) => r.breakLine || r.text.includes('\n'));
  const isSingleLine =
    !hasExplicitBreak &&
    rangeRect.height > 0 &&
    rangeRect.height <= Math.max(lineHeightPx * 1.45, fontSizePx * 1.65);

  const align = resolveAlignment(el);
  const isTruncated =
    cs.textOverflow === 'ellipsis' ||
    (cs.whiteSpace === 'nowrap' && (cs.overflow === 'hidden' || cs.overflowX === 'hidden'));

  let boxX = contentLeft;
  let boxY = contentTop;
  let boxW = contentW;
  let boxH = contentH;
  let valign: 'top' | 'middle' | 'bottom' = 'top';
  let lineSpacingPt: number | undefined;

  if (isSingleLine) {
    valign = 'middle';
    const extraW = isTruncated
      ? 4
      : Math.max(6, Math.min(18, Math.round(fontSizePx * 0.55)));

    if (align === 'center') {
      boxX = Math.max(2, contentLeft - extraW / 2);
      boxW = Math.min(EXPORT_BASE_WIDTH - boxX - 2, contentW + extraW);
    } else if (align === 'right') {
      boxX = Math.max(2, contentLeft - extraW);
      boxW = Math.min(EXPORT_BASE_WIDTH - boxX - 2, contentW + extraW);
    } else {
      boxW = Math.min(EXPORT_BASE_WIDTH - boxX - 4, contentW + extraW);
    }

    // If element is tall vertically (e.g., flex items-center), align strictly to actual text range
    if (contentH > rangeRect.height * 1.35) {
      boxY = rangeRect.top - slideRect.top - 2;
      boxH = rangeRect.height + 4;
    } else {
      boxY = contentTop - 1;
      boxH = Math.max(contentH + 2, fontSizePx * 1.25);
    }
  } else {
    valign = 'top';
    boxW = Math.min(EXPORT_BASE_WIDTH - boxX - 4, contentW + 5);
    boxY = contentTop - 1;
    boxH = contentH + 6;
    const basePt = pxToPt(fontSizePx);
    lineSpacingPt = Math.max(
      Number((basePt * 1.12).toFixed(1)),
      Math.min(Number((basePt * 1.85).toFixed(1)), Number((lineHeightPx * 0.75 * 0.96).toFixed(1)))
    );
  }

  return {
    x: pxToInX(boxX),
    y: pxToInY(boxY),
    w: pxToInX(Math.max(8, boxW)),
    h: pxToInY(Math.max(8, boxH)),
    align,
    valign,
    lineSpacingPt,
    isSingleLine,
    runs,
  };
}

function extractOrphanTextNode(
  textNode: Text,
  parentEl: HTMLElement,
  slideRect: DOMRect
): ExtractedTextBox | null {
  const text = normalizeInlineText(textNode.nodeValue || '').trim();
  if (!text) return null;

  const range = document.createRange();
  range.selectNodeContents(textNode);
  const rect = range.getBoundingClientRect();
  if (rect.width < 1 || rect.height < 1) return null;

  const cs = window.getComputedStyle(parentEl);
  const { hex, transparency } = cssColorToPptx(cs.color);
  const fontSizePx = parseFloat(cs.fontSize) || 12;
  const lineHeightPx = parseLineHeightPx(cs, fontSizePx);
  const weight = parseInt(cs.fontWeight, 10) || 400;

  const isSingleLine = rect.height <= Math.max(lineHeightPx * 1.45, fontSizePx * 1.65);
  const extraW = isSingleLine ? Math.max(6, Math.round(fontSizePx * 0.55)) : 4;
  const boxX = rect.left - slideRect.left;
  const boxY = rect.top - slideRect.top - 1;
  const boxW = Math.min(EXPORT_BASE_WIDTH - boxX - 4, rect.width + extraW);
  const boxH = rect.height + (isSingleLine ? 2 : 5);

  return {
    x: pxToInX(boxX),
    y: pxToInY(boxY),
    w: pxToInX(Math.max(8, boxW)),
    h: pxToInY(Math.max(8, boxH)),
    align: 'left',
    valign: isSingleLine ? 'middle' : 'top',
    isSingleLine,
    runs: [
      {
        text,
        color: hex,
        transparency,
        fontSizePt: pxToPt(fontSizePx),
        bold: weight >= 600,
        italic: cs.fontStyle === 'italic',
        fontFace: FONT_FAMILY_CJK,
      },
    ],
  };
}

function extractSvgTextBoxes(
  svg: SVGSVGElement,
  slideRect: DOMRect,
  hiddenSvgTexts: SVGTextElement[]
): ExtractedTextBox[] {
  const boxes: ExtractedTextBox[] = [];
  const textNodes = Array.from(svg.querySelectorAll('text'));

  for (const textEl of textNodes) {
    if (isHiddenElement(textEl)) continue;
    const raw = (textEl.textContent || '').replace(/\s+/g, ' ').trim();
    if (!raw) continue;

    const rect = textEl.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) continue;
    if (
      rect.right <= slideRect.left ||
      rect.left >= slideRect.right ||
      rect.bottom <= slideRect.top ||
      rect.top >= slideRect.bottom
    ) {
      continue;
    }

    const cs = window.getComputedStyle(textEl);
    const rawFontSize = parseFloat(cs.fontSize) || 10;

    // Account for SVG viewBox scaling via ScreenCTM
    let scaleY = 1;
    try {
      const ctm = textEl.getScreenCTM();
      if (ctm) {
        const s = Math.hypot(ctm.c, ctm.d);
        if (s > 0.05 && s < 20) {
          scaleY = s;
        }
      }
    } catch {
      // fallback scaleY = 1
    }

    const renderedFontPx = rawFontSize * scaleY;
    const { hex, transparency } = cssColorToPptx(cs.fill || cs.color);
    const weight = parseInt(cs.fontWeight, 10) || 400;
    const anchor = textEl.getAttribute('text-anchor') || cs.textAnchor || 'start';

    const align: 'left' | 'center' | 'right' =
      anchor === 'middle' ? 'center' : anchor === 'end' ? 'right' : 'left';

    const padX = Math.max(8, Math.round(renderedFontPx * 0.7));
    const left = rect.left - slideRect.left;
    const top = rect.top - slideRect.top;

    let boxX = left;
    if (align === 'center') {
      boxX = Math.max(2, left - padX / 2);
    } else if (align === 'right') {
      boxX = Math.max(2, left - padX);
    }
    const boxW = Math.min(EXPORT_BASE_WIDTH - boxX - 2, rect.width + padX);

    boxes.push({
      x: pxToInX(boxX),
      y: pxToInY(top - 2),
      w: pxToInX(Math.max(12, boxW)),
      h: pxToInY(Math.max(rect.height + 4, renderedFontPx * 1.25)),
      align,
      valign: 'middle',
      isSingleLine: true,
      runs: [
        {
          text: raw,
          color: hex,
          transparency,
          fontSizePt: pxToPt(renderedFontPx),
          bold: weight >= 600,
          italic: cs.fontStyle === 'italic',
          fontFace: FONT_FAMILY_CJK,
        },
      ],
    });

    hiddenSvgTexts.push(textEl);
  }

  return boxes;
}

interface StyleBackup {
  el: HTMLElement | SVGElement;
  color: string;
  webkitFill: string;
  textShadow: string;
  visibility: string;
  opacity: string;
  borderTopColor: string;
  borderRightColor: string;
  borderBottomColor: string;
  borderLeftColor: string;
}

function saveStyle(el: HTMLElement | SVGElement): StyleBackup {
  return {
    el,
    color: el.style.getPropertyValue('color'),
    webkitFill: el.style.getPropertyValue('-webkit-text-fill-color'),
    textShadow: el.style.getPropertyValue('text-shadow'),
    visibility: el.style.getPropertyValue('visibility'),
    opacity: el.style.getPropertyValue('opacity'),
    borderTopColor: el.style.getPropertyValue('border-top-color'),
    borderRightColor: el.style.getPropertyValue('border-right-color'),
    borderBottomColor: el.style.getPropertyValue('border-bottom-color'),
    borderLeftColor: el.style.getPropertyValue('border-left-color'),
  };
}

function restoreStyles(backups: StyleBackup[]): void {
  const restoreProp = (el: HTMLElement | SVGElement, prop: string, val: string) => {
    if (val) el.style.setProperty(prop, val);
    else el.style.removeProperty(prop);
  };

  for (const b of backups) {
    restoreProp(b.el, 'color', b.color);
    restoreProp(b.el, '-webkit-text-fill-color', b.webkitFill);
    restoreProp(b.el, 'text-shadow', b.textShadow);
    restoreProp(b.el, 'visibility', b.visibility);
    restoreProp(b.el, 'opacity', b.opacity);
    restoreProp(b.el, 'border-top-color', b.borderTopColor);
    restoreProp(b.el, 'border-right-color', b.borderRightColor);
    restoreProp(b.el, 'border-bottom-color', b.borderBottomColor);
    restoreProp(b.el, 'border-left-color', b.borderLeftColor);
  }
}

/**
 * Extracts a locked 1280x720 slide into 3 perfectly registered PowerPoint layers:
 * 1) Clean text-free & photo-free 2K Slide Background (cards, borders, gradients, SVG arrows/icons)
 * 2) Independent selectable/replaceable native PowerPoint images (exact object-fit crop)
 * 3) Independent native editable PowerPoint textboxes (HTML blocks + rich spans + SVG diagram labels)
 */
export async function extractEditableSlideBundle(
  root: HTMLElement,
  slide: SlideMeta,
  quality: ExportQuality,
  isDarkCover: boolean,
  speakerNote: string
): Promise<EditableSlideBundle> {
  const slideRect = root.getBoundingClientRect();
  const imgScale = quality === 'hd' ? 2 : 1.5;

  const images: ExtractedImageItem[] = [];
  const textBoxes: ExtractedTextBox[] = [];
  const hiddenImages: HTMLImageElement[] = [];
  const hiddenHtmlTextEls = new Set<HTMLElement>();
  const hiddenSvgTexts: SVGTextElement[] = [];

  // 1) Extract standalone <img> elements that do not have overlaid badges/scrims
  const allImgs = Array.from(root.querySelectorAll('img'));
  for (const img of allImgs) {
    if (isHiddenElement(img)) continue;
    if (isInsideDecorativeBackdrop(img, root)) continue;
    if (hasVisualOverlayOnImage(img, root)) continue;

    const rect = img.getBoundingClientRect();
    if (rect.width < 4 || rect.height < 4) continue;
    if (
      rect.right <= slideRect.left ||
      rect.left >= slideRect.right ||
      rect.bottom <= slideRect.top ||
      rect.top >= slideRect.bottom
    ) {
      continue;
    }

    const radius = getEffectiveBorderRadiusPx(img, root);
    const dataUrl = renderCroppedImageDataUrl(img, rect.width, rect.height, radius, imgScale);
    if (!dataUrl) continue;

    images.push({
      x: pxToInX(rect.left - slideRect.left),
      y: pxToInY(rect.top - slideRect.top),
      w: pxToInX(rect.width),
      h: pxToInY(rect.height),
      dataUrl,
    });
    hiddenImages.push(img);
  }

  // 2) Walk DOM to extract every HTML text block, orphan text node, and architecture SVG <text>
  const walk = (el: Element) => {
    if (isHiddenElement(el)) return;

    const tag = el.tagName.toLowerCase();
    if (tag === 'img' || tag === 'video' || tag === 'canvas' || tag === 'script' || tag === 'style') {
      return;
    }

    if (tag === 'svg') {
      if (!isInsideDecorativeBackdrop(el, root)) {
        const svgBoxes = extractSvgTextBoxes(
          el as SVGSVGElement,
          slideRect,
          hiddenSvgTexts
        );
        textBoxes.push(...svgBoxes);
      }
      return;
    }

    if (!(el instanceof HTMLElement)) return;
    if (isInsideDecorativeBackdrop(el, root)) return;

    if (!hasVisibleChildElements(el) || isPureInlineFlowBlock(el)) {
      const box = extractHtmlTextBox(el, slideRect);
      if (box) {
        textBoxes.push(box);
        hiddenHtmlTextEls.add(el);
        // Also hide inline descendants so custom span colors don't ghost in background capture
        el.querySelectorAll('*').forEach((desc) => {
          if (desc instanceof HTMLElement) {
            hiddenHtmlTextEls.add(desc);
          }
        });
      }
      return;
    }

    // Container node: descend into child elements and capture any direct orphan text nodes
    for (const child of Array.from(el.childNodes)) {
      if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child as Element);
      } else if (child.nodeType === Node.TEXT_NODE && (child.nodeValue || '').trim().length > 0) {
        const orphanBox = extractOrphanTextNode(child as Text, el, slideRect);
        if (orphanBox) {
          textBoxes.push(orphanBox);
          hiddenHtmlTextEls.add(el);
        }
      }
    }
  };

  walk(root);

  // 3) Temporarily lock <svg> currentColor & element border colors, hide extracted text & images,
  //    capture the clean Layer 1 architectural background, then restore DOM styles cleanly.
  const backups: StyleBackup[] = [];
  const backedUp = new Set<Element>();
  const trackBackup = (node: HTMLElement | SVGElement) => {
    if (!backedUp.has(node)) {
      backedUp.add(node);
      backups.push(saveStyle(node));
    }
  };

  let backgroundDataUrl: string;
  try {
    // Lock computed color on every <svg> BEFORE setting color: transparent on parents
    root.querySelectorAll('svg').forEach((svg) => {
      const svgEl = svg as SVGSVGElement;
      const computedColor = window.getComputedStyle(svgEl).color;
      trackBackup(svgEl);
      svgEl.style.setProperty('color', computedColor, 'important');
    });

    for (const img of hiddenImages) {
      trackBackup(img);
      img.style.setProperty('visibility', 'hidden', 'important');
    }

    // Snapshot computed border colors before modifying `color` so `currentColor` borders stay intact
    const htmlColorLocks = Array.from(hiddenHtmlTextEls).map((htmlEl) => {
      const cs = window.getComputedStyle(htmlEl);
      return {
        el: htmlEl,
        hasBorder:
          (parseFloat(cs.borderTopWidth) || 0) > 0 ||
          (parseFloat(cs.borderRightWidth) || 0) > 0 ||
          (parseFloat(cs.borderBottomWidth) || 0) > 0 ||
          (parseFloat(cs.borderLeftWidth) || 0) > 0,
        bt: cs.borderTopColor,
        br: cs.borderRightColor,
        bb: cs.borderBottomColor,
        bl: cs.borderLeftColor,
      };
    });

    for (const lock of htmlColorLocks) {
      trackBackup(lock.el);
      if (lock.hasBorder) {
        lock.el.style.setProperty('border-top-color', lock.bt, 'important');
        lock.el.style.setProperty('border-right-color', lock.br, 'important');
        lock.el.style.setProperty('border-bottom-color', lock.bb, 'important');
        lock.el.style.setProperty('border-left-color', lock.bl, 'important');
      }
      lock.el.style.setProperty('color', 'transparent', 'important');
      lock.el.style.setProperty('-webkit-text-fill-color', 'transparent', 'important');
      lock.el.style.setProperty('text-shadow', 'none', 'important');
    }

    for (const svgText of hiddenSvgTexts) {
      trackBackup(svgText);
      svgText.style.setProperty('opacity', '0', 'important');
    }

    backgroundDataUrl = await captureSlideElement(root, quality, isDarkCover);
  } finally {
    restoreStyles(backups);
  }

  return {
    slide,
    backgroundDataUrl,
    images,
    textBoxes,
    speakerNote,
  };
}

/**
 * Writes an ExtractedTextBox to a PptxGenJS slide with zero default padding,
 * zh-CN line breaking, and calibrated run styling.
 */
export function appendTextBoxToPptxSlide(
  pptxSlide: PptxGenJS.Slide,
  box: ExtractedTextBox
): void {
  const textItems: PptxGenJS.TextProps[] = box.runs.map((run) => ({
    text: run.text,
    options: {
      color: run.color,
      transparency: run.transparency > 0 ? run.transparency : undefined,
      fontSize: run.fontSizePt,
      bold: run.bold,
      italic: run.italic,
      fontFace: run.fontFace,
      lang: 'zh-CN',
      breakLine: run.breakLine,
    },
  }));

  pptxSlide.addText(textItems, {
    x: box.x,
    y: box.y,
    w: box.w,
    h: box.h,
    align: box.align,
    valign: box.valign,
    margin: 0,
    wrap: true,
    lineSpacing: box.lineSpacingPt,
    paraSpaceBefore: 0,
    paraSpaceAfter: 0,
  });
}
