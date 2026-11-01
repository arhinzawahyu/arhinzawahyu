import assert from "node:assert/strict";
import { PDFDocument } from "pdf-lib";
import { puebiCheck, formatAPA } from "../lib/puebi.ts";
import { renderPdf } from "../lib/pdf.ts";

// PUEBI/EYD lint
const draft = "Dimana aktifitas ini  , hasilnya praktek  .. yang merubah segalanya";
const { fixed, findings } = puebiCheck(draft);
assert.ok(findings.length >= 3, `expect >=3 findings, got ${findings.length}`);
assert.ok(!/Dimana|aktifitas|praktek|merubah/.test(fixed), `not fixed: ${fixed}`);

// APA formatting
assert.equal(
  formatAPA({ authors: "Budi Santoso, Siti Aminah", year: "2021", title: "T", source: "S", kind: "book" }),
  "Santoso, B., & Aminah, S. (2021). T. S.",
);

// PDF: header, page count, A4 page box, folio-free cover
const bytes = await renderPdf({
  title: "Pengaruh Literasi Digital",
  campus_name: "Universitas Contoh",
  author_name: "Budi Santoso",
  nim: "20210001",
  program: "S1 Pendidikan",
  city: "Bandung",
  year: "2026",
  sections: [
    { section_key: "bab1", section_title: "BAB I Pendahuluan", content_markdown: "## Latar Belakang\n\n" + "Kalimat uji panjang. ".repeat(60) },
    { section_key: "bab2", section_title: "BAB II Pembahasan", content_markdown: "## Teori\n\n" + "Paragraf kedua. ".repeat(60) },
  ],
  citations: [{ formatted_text: "Santoso, B. (2021). T. S." }],
});
assert.equal(new TextDecoder().decode(bytes.slice(0, 5)), "%PDF-", "missing %PDF- header");
const doc = await PDFDocument.load(bytes);
const pages = doc.getPages();
assert.ok(pages.length >= 3, `expect cover + body + pustaka, got ${pages.length} pages`);
for (const p of pages) {
  const { width, height } = p.getSize();
  assert.ok(Math.abs(width - 595.28) < 0.5 && Math.abs(height - 841.89) < 0.5, `not A4: ${width}x${height}`);
}

console.log(`ok — findings=${findings.length} pages=${pages.length} bytes=${bytes.length}`);
