import { domToCanvas } from 'modern-screenshot';
import { jsPDF } from 'jspdf';
import PptxGenJS from 'pptxgenjs';
import type { SlideMeta } from '../data/deckData';
import type { DeckEdition } from '../context/DeckEditionContext';
import { EDITION_META } from '../data/editionAdapter';
import {
  appendTextBoxToPptxSlide,
  type EditableSlideBundle,
} from './editablePptxExtractor';

export type ExportFormat = 'pdf' | 'pptx-editable' | 'pptx-flat';
export type ExportQuality = 'hd' | 'standard';

export interface SlideCaptureResult {
  slide: SlideMeta;
  dataUrl: string;
  speakerNote: string;
}

export interface ExportProgress {
  phase: 'rendering' | 'packaging' | 'done';
  current: number;
  total: number;
  slideId?: number;
  slideTitle?: string;
  previewUrl?: string;
  statsLabel?: string;
}

export interface ExportResult {
  filename: string;
  sizeBytes: number;
  pageCount: number;
  format: ExportFormat;
  textBoxCount?: number;
  imageCount?: number;
}

export const EXPORT_BASE_WIDTH = 1280;
export const EXPORT_BASE_HEIGHT = 720;

const QUALITY_CONFIG: Record<ExportQuality, { scale: number; jpegQuality: number; label: string }> = {
  hd: {
    scale: 2,
    jpegQuality: 0.94,
    label: '2K超清',
  },
  standard: {
    scale: 1.5,
    jpegQuality: 0.9,
    label: '1080P轻享',
  },
};

function waitFrames(count = 2): Promise<void> {
  return new Promise((resolve) => {
    let remaining = count;
    const tick = () => {
      remaining -= 1;
      if (remaining <= 0) {
        resolve();
      } else {
        requestAnimationFrame(tick);
      }
    };
    requestAnimationFrame(tick);
  });
}

function waitMs(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Ensures every <img> inside the off-screen export slide has finished loading and decoding
 * before taking a snapshot, preventing blank or half-rendered figures.
 */
export async function waitForSlideAssets(container: HTMLElement): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([document.fonts.ready, waitMs(2500)]);
    } catch {
      // Proceed with available fonts
    }
  }

  const imgs = Array.from(container.querySelectorAll('img'));
  await Promise.all(
    imgs.map(async (img) => {
      if (!img.complete) {
        await new Promise<void>((resolve) => {
          const timer = window.setTimeout(resolve, 5000);
          const done = () => {
            window.clearTimeout(timer);
            resolve();
          };
          img.addEventListener('load', done, { once: true });
          img.addEventListener('error', done, { once: true });
        });
      }
      if (typeof img.decode === 'function') {
        try {
          await Promise.race([img.decode(), waitMs(1500)]);
        } catch {
          // Ignore decode failures for SVGs or already-decoded images
        }
      }
    })
  );

  await waitFrames(2);
  await waitMs(40);
}

/**
 * Captures a locked 1280x720 slide DOM container as a crisp high-DPI JPEG data URL.
 * Uses modern-screenshot (native browser SVG foreignObject) so Tailwind v4 oklch colors,
 * flexbox/grid alignments, inline SVGs, and web fonts stay 100% distortion-free.
 */
export async function captureSlideElement(
  container: HTMLElement,
  quality: ExportQuality,
  isDarkCover: boolean
): Promise<string> {
  const { scale, jpegQuality } = QUALITY_CONFIG[quality];
  const bg = isDarkCover ? '#263175' : '#FFFFFF';

  const captureOptions = {
    width: EXPORT_BASE_WIDTH,
    height: EXPORT_BASE_HEIGHT,
    scale,
    backgroundColor: bg,
    timeout: 15000,
    fetch: {
      requestInit: {
        cache: 'force-cache' as RequestCache,
      },
      bypassingCache: false,
    },
    features: {
      removeControlCharacter: true,
      removeAbnormalAttributes: true,
      copyScrollbar: false,
      fixSvgXmlDecode: true,
    },
    filter: (node: Node) => {
      if (node instanceof HTMLElement && node.classList.contains('no-print')) {
        return false;
      }
      return true;
    },
  };

  let canvas: HTMLCanvasElement;
  try {
    canvas = await domToCanvas(container, captureOptions);
  } catch {
    // Graceful fallback if remote font stylesheet fetch fails in offline environments
    canvas = await domToCanvas(container, {
      ...captureOptions,
      font: false,
    });
  }

  // Paint onto an opaque background canvas to prevent any transparent edge artifacts in JPEG
  const outCanvas = document.createElement('canvas');
  outCanvas.width = EXPORT_BASE_WIDTH * scale;
  outCanvas.height = EXPORT_BASE_HEIGHT * scale;
  const ctx = outCanvas.getContext('2d');
  if (!ctx) {
    return canvas.toDataURL('image/jpeg', jpegQuality);
  }

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, outCanvas.width, outCanvas.height);
  ctx.drawImage(canvas, 0, 0, outCanvas.width, outCanvas.height);

  return outCanvas.toDataURL('image/jpeg', jpegQuality);
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 10000);
}

function buildFilename(
  format: ExportFormat,
  quality: ExportQuality,
  edition: DeckEdition,
  singleSlideId?: number
): string {
  const base = EDITION_META[edition].fileBaseName;
  const ext = format === 'pdf' ? 'pdf' : 'pptx';
  const modeTag =
    format === 'pptx-editable'
      ? '可编辑版'
      : format === 'pptx-flat'
        ? `锁版_${QUALITY_CONFIG[quality].label}`
        : QUALITY_CONFIG[quality].label;
  const suffix = singleSlideId
    ? `_P${String(singleSlideId).padStart(2, '0')}单页_${modeTag}`
    : `_16x9_${modeTag}`;
  return `${base}${suffix}.${ext}`;
}

/**
 * Packages captured 16:9 high-DPI slide frames into a direct-download PDF file.
 * Page geometry is exact 960pt x 540pt (13.333in x 7.5in = PowerPoint 16:9 widescreen).
 */
export async function buildAndDownloadPdf(
  captures: SlideCaptureResult[],
  quality: ExportQuality,
  edition: DeckEdition = 'xiongan',
  singleSlideId?: number
): Promise<ExportResult> {
  const PAGE_W_PT = 960;
  const PAGE_H_PT = 540;
  const meta = EDITION_META[edition];

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'pt',
    format: [PAGE_W_PT, PAGE_H_PT],
    compress: true,
  });

  pdf.setProperties({
    title: meta.docTitle,
    subject: meta.docSubject,
    creator: 'Digitwin 孪数科技',
    author: 'Digitwin 孪数科技',
  });

  captures.forEach((item, index) => {
    if (index > 0) {
      pdf.addPage([PAGE_W_PT, PAGE_H_PT], 'landscape');
    }
    pdf.addImage(
      item.dataUrl,
      'JPEG',
      0,
      0,
      PAGE_W_PT,
      PAGE_H_PT,
      `slide_${item.slide.id}`,
      'FAST'
    );
  });

  const blob = pdf.output('blob');
  const filename = buildFilename('pdf', quality, edition, singleSlideId);
  triggerBlobDownload(blob, filename);

  return {
    filename,
    sizeBytes: blob.size,
    pageCount: captures.length,
    format: 'pdf',
  };
}

/**
 * Packages 3-layer extracted slide bundles into a genuinely EDITABLE 16:9 PowerPoint (.pptx):
 * - Native Slide Background: clean text-free/photo-free visual chrome (cards, borders, gradients, SVG arrows)
 * - Native Images: independent selectable/replaceable photos & logos with exact object-fit crop
 * - Native TextBoxes: every title, KPI, paragraph, table cell, inline highlight & diagram label editable in-place
 * - Speaker Notes: full presenter script written to PowerPoint Notes pane
 */
export async function buildAndDownloadEditablePptx(
  bundles: EditableSlideBundle[],
  quality: ExportQuality,
  edition: DeckEdition = 'xiongan',
  singleSlideId?: number
): Promise<ExportResult> {
  const meta = EDITION_META[edition];
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.title = `${meta.docTitle}（可编辑版）`;
  pptx.subject = meta.docSubject;
  pptx.author = 'Digitwin 孪数科技';
  pptx.company = 'Digitwin 孪数科技';

  let totalTextBoxes = 0;
  let totalImages = 0;

  bundles.forEach((bundle) => {
    const pptxSlide = pptx.addSlide();

    // Layer 1: Native Slide Background (unselectable visual frame so marquee-select only picks text & photos)
    pptxSlide.background = { data: bundle.backgroundDataUrl };

    // Layer 2: Independent selectable & replaceable native images
    bundle.images.forEach((img) => {
      pptxSlide.addImage({
        data: img.dataUrl,
        x: img.x,
        y: img.y,
        w: img.w,
        h: img.h,
      });
      totalImages += 1;
    });

    // Layer 3: Independent native editable textboxes
    bundle.textBoxes.forEach((tb) => {
      appendTextBoxToPptxSlide(pptxSlide, tb);
      totalTextBoxes += 1;
    });

    // Speaker Notes
    if (bundle.speakerNote && bundle.speakerNote.trim().length > 0) {
      const header = `【P${String(bundle.slide.id).padStart(2, '0')} · ${bundle.slide.shortTitle}】\n`;
      const takeawayLine = bundle.slide.takeaway ? `\n核心结论：${bundle.slide.takeaway}` : '';
      pptxSlide.addNotes(`${header}${bundle.speakerNote.trim()}${takeawayLine}`);
    }
  });

  const raw = await pptx.write({ outputType: 'blob' });
  const blob =
    raw instanceof Blob
      ? raw
      : new Blob([raw as BlobPart], {
          type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        });

  const filename = buildFilename('pptx-editable', quality, edition, singleSlideId);
  triggerBlobDownload(blob, filename);

  return {
    filename,
    sizeBytes: blob.size,
    pageCount: bundles.length,
    format: 'pptx-editable',
    textBoxCount: totalTextBoxes,
    imageCount: totalImages,
  };
}

/**
 * Packages captured 16:9 high-DPI slide frames into a locked zero-reflow PowerPoint (.pptx) file.
 * Layout is locked to LAYOUT_WIDE (13.333in x 7.5in) with every slide's speaker notes
 * embedded natively into PowerPoint's Presenter Notes pane.
 */
export async function buildAndDownloadPptx(
  captures: SlideCaptureResult[],
  totalDeckSlides: number,
  quality: ExportQuality,
  edition: DeckEdition = 'xiongan',
  singleSlideId?: number
): Promise<ExportResult> {
  const meta = EDITION_META[edition];
  const pptx = new PptxGenJS();
  pptx.layout = 'LAYOUT_WIDE';
  pptx.title = meta.docTitle;
  pptx.subject = meta.docSubject;
  pptx.author = 'Digitwin 孪数科技';
  pptx.company = 'Digitwin 孪数科技';

  captures.forEach(({ slide, dataUrl, speakerNote }) => {
    const pptxSlide = pptx.addSlide();
    const isCover = slide.id === 1 || slide.id === totalDeckSlides;
    pptxSlide.background = { color: isCover ? '263175' : 'FFFFFF' };

    pptxSlide.addImage({
      data: dataUrl,
      x: 0,
      y: 0,
      w: '100%',
      h: '100%',
    });

    if (speakerNote && speakerNote.trim().length > 0) {
      const header = `【P${String(slide.id).padStart(2, '0')} · ${slide.shortTitle}】\n`;
      const takeawayLine = slide.takeaway ? `\n核心结论：${slide.takeaway}` : '';
      pptxSlide.addNotes(`${header}${speakerNote.trim()}${takeawayLine}`);
    }
  });

  const raw = await pptx.write({ outputType: 'blob' });
  const blob =
    raw instanceof Blob
      ? raw
      : new Blob([raw as BlobPart], {
          type: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        });

  const filename = buildFilename('pptx-flat', quality, edition, singleSlideId);
  triggerBlobDownload(blob, filename);

  return {
    filename,
    sizeBytes: blob.size,
    pageCount: captures.length,
    format: 'pptx-flat',
  };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
