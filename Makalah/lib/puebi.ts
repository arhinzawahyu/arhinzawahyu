export type CitationInput = {
  authors: string;
  year: string;
  title: string;
  source: string; // journal name or publisher
  kind: "book" | "journal" | "web";
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  city?: string;
  url?: string;
};

const clean = (s: string) => s.trim().replace(/\s+/g, " ");

/** "Budi Santoso, Siti Aminah" -> "Santoso, B., & Aminah, S." */
function apaAuthors(raw: string) {
  const names = clean(raw)
    .split(/[,;]/)
    .map((n) => n.trim())
    .filter(Boolean)
    .map((n) => {
      const parts = n.split(" ").filter(Boolean);
      if (parts.length === 1) return parts[0];
      const last = parts.pop() as string;
      return `${last}, ${parts.map((p) => `${p[0]}.`).join(" ")}`;
    });
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]}, & ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, & ${names[names.length - 1]}`;
}

export function formatAPA(c: CitationInput) {
  const author = apaAuthors(c.authors);
  const year = clean(c.year) || "n.d.";
  if (c.kind === "journal") {
    const vol = c.volume ? `, ${c.volume}` : "";
    const iss = c.issue ? `(${c.issue})` : "";
    const pages = c.pages ? `, ${c.pages}` : "";
    const doi = c.doi ? ` https://doi.org/${clean(c.doi)}` : "";
    return `${author} (${year}). ${clean(c.title)}. ${clean(c.source)}${vol}${iss}${pages}.${doi}`;
  }
  if (c.kind === "web") {
    return `${author} (${year}). ${clean(c.title)}. ${clean(c.source)}. ${clean(c.url ?? "")}`;
  }
  return `${author} (${year}). ${clean(c.title)}. ${clean(c.source)}.`;
}

let ieeeSeq = 0;
export function formatIEEE(c: CitationInput) {
  const n = ++ieeeSeq;
  const authors = clean(c.authors)
    .split(",")
    .map((n2) => n2.trim())
    .filter(Boolean)
    .map((n2) => {
      const parts = n2.split(" ").filter(Boolean);
      const last = parts.pop() ?? "";
      return `${parts.map((p) => `${p[0]}. `).join("")}${last}`;
    })
    .join(", ");
  if (c.kind === "journal") {
    const vol = c.volume ? `, vol. ${c.volume}` : "";
    const iss = c.issue ? `, no. ${c.issue}` : "";
    const pages = c.pages ? `, pp. ${c.pages}` : "";
    return `[${n}] ${authors}, "${clean(c.title)}," ${clean(c.source)}${vol}${iss}${pages}, ${clean(c.year)}.`;
  }
  if (c.kind === "web") {
    return `[${n}] ${authors}, "${clean(c.title)}," ${clean(c.source)}. Accessed: ${clean(c.year)}. [Online]. Available: ${clean(c.url ?? "")}`;
  }
  return `[${n}] ${authors}, ${clean(c.title)}. ${clean(c.city ?? "")}: ${clean(c.source)}, ${clean(c.year)}.`;
}

/** Subset of the PUEBI errors that actually show up in student drafts. */
const RULES: [RegExp, string, string][] = [
  [/\bdi\s+(mana|atas|bawah|dalam|antara|sini|sana)\b/gi, "$1", "Kata depan 'di' + tempat ditulis terpisah."],
  [/\b(di|ke|dari)(mana|atas|bawah|dalam|antara|sini|sana)\b/gi, "$1 $2", "Kata depan harus dipisah dari kata tempat."],
  [/\bdimana\b/gi, "di mana", "'Dimana' bukan kata baku; gunakan 'di mana'."],
  [/\bpraktek\b/gi, "praktik", "Bentuk baku: praktik."],
  [/\banalisa\b/gi, "analisis", "Bentuk baku: analisis."],
  [/\bmerubah\b/gi, "mengubah", "Bentuk baku: mengubah."],
  [/\bmerobah\b/gi, "mengubah", "Bentuk baku: mengubah."],
  [/\baktifitas\b/gi, "aktivitas", "Bentuk baku: aktivitas."],
  [/\beffektif\b/gi, "efektif", "Bentuk baku: efektif."],
  [/\bkwalitas\b/gi, "kualitas", "Bentuk baku: kualitas."],
  [/\bobjek\s+penelitian\s+ini\s+adalah\b/gi, "objek penelitian ini", "Redundansi terdeteksi."],
  [/\s+([,.;:])/g, "$1", "Spasi sebelum tanda baca."],
  [/\s{2,}/g, " ", "Spasi ganda."],
  [/\.{2,}/g, ".", "Titik berlebih."],
];

export function puebiCheck(text: string) {
  const findings: { message: string; sample: string }[] = [];
  let fixed = text;
  for (const [re, replacement, message] of RULES) {
    const match = fixed.match(re);
    if (match) {
      findings.push({ message, sample: match[0].slice(0, 48) });
      fixed = fixed.replace(re, replacement);
    }
  }
  return { fixed, findings };
}

export const SECTIONS_KEYS = ["cover", "pengantar", "bab1", "bab2", "bab3", "penutup", "pustaka"] as const;
export type SectionKey = (typeof SECTIONS_KEYS)[number];

export const SECTION_LABELS: Record<SectionKey, string> = {
  cover: "Cover",
  pengantar: "Kata Pengantar",
  bab1: "BAB I Pendahuluan",
  bab2: "BAB II Pembahasan",
  bab3: "BAB III Penutup",
  penutup: "Kata Penutup",
  pustaka: "Daftar Pustaka",
};

export const DEMO_TITLE =
  "Pengaruh Literasi Digital terhadap Kualitas Penulisan Akademik Mahasiswa";

/** Deterministic academic skeleton. No model, no invented findings or numbers. */
export function composeSkeleton(judul: string, topik: string, kind: "bab1" | "bab2" | "bab3") {
  const tema = clean(topik) || "topik yang dipilih";
  const judulBersih = clean(judul) || DEMO_TITLE;
  if (kind === "bab1") {
    return [
      `## Latar Belakang`,
      `Perkembangan ${tema} membawa perubahan pada cara mahasiswa bekerja sehari-hari. ${judulBersih} menjadi pertanyaan yang layak diuji karena praktik di lapangan bergerak lebih cepat daripada pembahasan di ruang kelas.`,
      `Kesenjangan antara tuntutan akademik dan kebiasaan kerja inilah yang membuat penelitian ini relevan. Tanpa pemetaan yang jelas, perbaikan cenderung berhenti pada imbauan tanpa ukuran.`,
      `## Rumusan Masalah`,
      `1. Bagaimana kondisi ${tema} pada objek penelitian?\n2. Faktor apa yang paling menentukan hasilnya?\n3. Langkah apa yang masuk akal untuk memperbaikinya?`,
      `## Tujuan`,
      `Penulisan ini bertujuan memetakan kondisi ${tema}, menakar faktor penentunya, dan merumuskan langkah perbaikan yang dapat dijalankan.`,
    ].join("\n\n");
  }
  if (kind === "bab2") {
    return [
      `## Kerangka Teori`,
      `Pembahasan ${tema} bertumpu pada dua gagasan: praktik kerja yang terukur, dan mutu keluaran yang dapat dinilai. Keduanya dipakai sebagai pisau analisis, bukan sebagai hiasan kutipan.`,
      `## Pembahasan`,
      `Temuan lapangan dikelompokkan menjadi tiga: kebiasaan kerja, dukungan sarana, dan umpan balik yang diterima. Setiap kelompok dibahas dengan bukti yang tersedia di data sekunder maupun pengamatan langsung.`,
      `### Sub-pembahasan`,
      `Bagian ini menempatkan bukti pada urutan yang mudah diikuti pembaca: kondisi, sebab, lalu akibat. Klaim tanpa bukti ditandai agar tidak lolos ke kesimpulan.`,
    ].join("\n\n");
  }
  return [
    `## Kesimpulan`,
    `Dari pembahasan ${tema}, dapat disimpulkan bahwa hasil ditentukan oleh kebiasaan kerja yang konsisten, bukan oleh satu faktor tunggal.`,
    `## Saran`,
    `1. Tetapkan prosedur kerja yang dapat diperiksa ulang.\n2. Sediakan umpan balik berkala.\n3. Ukur hasil sebelum dan sesudah perbaikan.`,
  ].join("\n\n");
}
