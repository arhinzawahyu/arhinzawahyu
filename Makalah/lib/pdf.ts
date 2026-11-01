import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";

const CM = 28.3464567;
const PAGE = { w: 595.28, h: 841.89 };
const MARGIN = { top: 4 * CM, left: 4 * CM, right: 3 * CM, bottom: 3 * CM };
const SIZE = 12;
const LEADING = SIZE * 1.5;
const INDENT = 1.27 * CM;
const INK = rgb(0.07, 0.06, 0.12);

export type PdfInput = {
  title: string;
  campus_name: string;
  author_name: string;
  nim: string;
  program: string;
  city: string;
  year: string;
  sections: { section_key: string; section_title: string; content_markdown: string }[];
  citations: { formatted_text: string }[];
};

type Ctx = { page: PDFPage; y: number; doc: PDFDocument; font: PDFFont; bold: PDFFont };

function newPage(ctx: Omit<Ctx, "page" | "y">): Ctx {
  const page = ctx.doc.addPage([PAGE.w, PAGE.h]);
  return { ...ctx, page, y: PAGE.h - MARGIN.top };
}

function wrap(text: string, font: PDFFont, size: number, width: number) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[][] = [];
  let line: string[] = [];
  for (const word of words) {
    const candidate = [...line, word].join(" ");
    if (font.widthOfTextAtSize(candidate, size) > width && line.length) {
      lines.push(line);
      line = [word];
    } else {
      line.push(word);
    }
  }
  if (line.length) lines.push(line);
  return lines;
}

function justify(
  ctx: Ctx,
  words: string[],
  x: number,
  width: number,
  last: boolean,
  size = SIZE,
) {
  if (last || words.length === 1) {
    ctx.page.drawText(words.join(" "), { x, y: ctx.y - size, size, font: ctx.font, color: INK });
    return;
  }
  const textWidth = words.reduce((acc, w) => acc + ctx.font.widthOfTextAtSize(w, size), 0);
  const gap = (width - textWidth) / (words.length - 1);
  let cursor = x;
  for (const word of words) {
    ctx.page.drawText(word, { x: cursor, y: ctx.y - size, size, font: ctx.font, color: INK });
    cursor += ctx.font.widthOfTextAtSize(word, size) + gap;
  }
}

function ensure(ctx: Ctx, needed: number) {
  if (ctx.y - needed >= MARGIN.bottom) return false;
  ctx.page = ctx.doc.addPage([PAGE.w, PAGE.h]);
  ctx.y = PAGE.h - MARGIN.top;
  return true;
}

function paragraph(ctx: Ctx, text: string, opts: { indent?: boolean; bold?: boolean; center?: boolean } = {}) {
  const width = PAGE.w - MARGIN.left - MARGIN.right;
  const x = MARGIN.left + (opts.indent ? INDENT : 0);
  const font = opts.bold ? ctx.bold : ctx.font;
  const lines = wrap(text, font, SIZE, width - (opts.indent ? INDENT : 0));
  lines.forEach((words, i) => {
    ensure(ctx, LEADING);
    const last = i === lines.length - 1;
    if (opts.center) {
      const line = words.join(" ");
      const w = font.widthOfTextAtSize(line, SIZE);
      ctx.page.drawText(line, {
        x: (PAGE.w - w) / 2,
        y: ctx.y - SIZE,
        size: SIZE,
        font,
        color: INK,
      });
    } else if (opts.bold) {
      ctx.page.drawText(words.join(" "), {
        x,
        y: ctx.y - SIZE,
        size: SIZE,
        font,
        color: INK,
      });
    } else {
      justify({ ...ctx, font }, words, x, width - (opts.indent ? INDENT : 0), last);
    }
    ctx.y -= LEADING;
  });
}

const stripMd = (md: string) =>
  md
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");

export async function renderPdf(data: PdfInput) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.TimesRoman);
  const bold = await doc.embedFont(StandardFonts.TimesRomanBold);

  // --- cover -------------------------------------------------------------
  let ctx: Ctx = { doc, font, bold, page: doc.addPage([PAGE.w, PAGE.h]), y: 0 };
  const center = (text: string, y: number, size: number, f: PDFFont, spaced = 1) => {
    if (spaced === 1) {
      const w = f.widthOfTextAtSize(text, size);
      ctx.page.drawText(text, { x: (PAGE.w - w) / 2, y, size, font: f, color: INK });
      return;
    }
    const gap = size * (spaced - 1);
    const width = f.widthOfTextAtSize(text, size) + gap * Math.max(0, text.length - 1);
    let x = (PAGE.w - width) / 2;
    for (const ch of text) {
      ctx.page.drawText(ch, { x, y, size, font: f, color: INK });
      x += f.widthOfTextAtSize(ch, size) + gap;
    }
  };

  center("MAKALAH", PAGE.h - MARGIN.top, 14, bold);
  center(data.campus_name.toUpperCase() || "NAMA PERGURUAN TINGGI", PAGE.h - MARGIN.top - 24, 12, bold);

  const titleLines = wrap(data.title.toUpperCase(), bold, 14, PAGE.w - MARGIN.left - MARGIN.right);
  let coverY = PAGE.h - MARGIN.top - 150;
  titleLines.forEach((words) => {
    center(words.join(" "), coverY, 14, bold);
    coverY -= 21;
  });

  center("Disusun oleh:", coverY - 60, SIZE, font);
  center(data.author_name || "Nama Penulis", coverY - 78, SIZE, bold);
  center(`NIM ${data.nim || "0000000000"}`, coverY - 96, SIZE, font);
  center(data.program || "Program Studi", coverY - 132, SIZE, font);
  center((data.city || "Kota") + ", " + (data.year || new Date().getFullYear()), PAGE.h - MARGIN.bottom - 40, SIZE, font);

  // --- body --------------------------------------------------------------
  ctx = newPage({ doc, font, bold });
  const order = ["pengantar", "bab1", "bab2", "bab3", "penutup"];
  for (const key of order) {
    const section = data.sections.find((s) => s.section_key === key);
    const body = stripMd(section?.content_markdown ?? "").trim();
    if (!body) continue;
    ensure(ctx, LEADING * 4);
    const heading =
      key === "pengantar" ? "KATA PENGANTAR" : (section?.section_title ?? "").toUpperCase();
    paragraph(ctx, heading, { bold: true, center: true });
    ctx.y -= LEADING;
    for (const block of body.split(/\n{2,}/)) {
      const lines = block.split("\n");
      // "## X" headings survive as single-line blocks after stripMd.
      const isHeading =
        section?.content_markdown?.includes(`## ${block.trim()}`) ||
        section?.content_markdown?.includes(`### ${block.trim()}`);
      if (isHeading) {
        ctx.y -= LEADING / 2;
        paragraph(ctx, block.trim(), { bold: true });
        ctx.y -= LEADING / 2;
      } else if (/^\d+\.\s/.test(block.trim())) {
        block
          .trim()
          .split("\n")
          .forEach((item) => {
            ensure(ctx, LEADING);
            paragraph(ctx, item.replace(/^\d+\.\s*/, "- "), { indent: true });
          });
      } else {
        ensure(ctx, LEADING);
        paragraph(ctx, lines.join(" "), { indent: true });
      }
      ctx.y -= LEADING / 2;
    }
    ctx.y -= LEADING;
  }

  if (data.citations.length) {
    ensure(ctx, LEADING * 3);
    paragraph(ctx, "DAFTAR PUSTAKA", { bold: true, center: true });
    ctx.y -= LEADING;
    const width = PAGE.w - MARGIN.left - MARGIN.right;
    for (const cite of data.citations) {
      const lines = wrap(cite.formatted_text, font, SIZE, width - INDENT);
      lines.forEach((words, i) => {
        ensure(ctx, LEADING);
        const x = MARGIN.left + (i === 0 ? 0 : INDENT);
        ctx.page.drawText(words.join(" "), {
          x,
          y: ctx.y - SIZE,
          size: SIZE,
          font,
          color: INK,
        });
        ctx.y -= LEADING;
      });
      ctx.y -= LEADING / 2;
    }
  }

  // --- folios ------------------------------------------------------------
  const pages = doc.getPages();
  pages.forEach((page, i) => {
    if (i === 0) return;
    const label = String(i + 1);
    const w = font.widthOfTextAtSize(label, 10);
    page.drawText(label, {
      x: (PAGE.w - w) / 2,
      y: MARGIN.bottom / 2,
      size: 10,
      font,
      color: INK,
    });
  });

  return doc.save();
}
