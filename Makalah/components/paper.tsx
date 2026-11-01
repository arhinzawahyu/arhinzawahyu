import type { ReactNode } from "react";

export type PaperMeta = {
  title: string;
  campus: string;
  author: string;
  nim: string;
  program: string;
  city: string;
  year: string;
};

export type PaperSection = { section_key: string; content_markdown: string };

function Blocks({ md, ragged }: { md: string; ragged?: boolean }) {
  return (
    <>
      {md.split(/\n{2,}/).map((block, i) => {
        const text = block.trim();
        if (!text) return null;
        if (text.startsWith("### ")) {
          return (
            <p key={i} className="font-bold" style={{ marginTop: "1.1em" }}>
              {text.slice(4)}
            </p>
          );
        }
        if (text.startsWith("## ")) {
          return (
            <p key={i} className="font-bold" style={{ marginTop: "1.1em" }}>
              {text.slice(3)}
            </p>
          );
        }
        if (/^\d+\.\s/m.test(text)) {
          return (
            <ol key={i} className="list-decimal pl-[1.4em]" style={{ marginTop: "0.6em" }}>
              {text.split("\n").map((line, j) => (
                <li key={j}>{line.replace(/^\d+\.\s*/, "")}</li>
              ))}
            </ol>
          );
        }
        return (
          <p
            key={i}
            style={{
              marginTop: "0.55em",
              textIndent: "6.05cqw",
              textAlign: ragged ? "left" : "justify",
              fontFamily: ragged ? "var(--font-mono)" : undefined,
              fontSize: ragged ? "1.77cqw" : undefined,
              lineHeight: ragged ? 1.35 : undefined,
            }}
          >
            {text}
          </p>
        );
      })}
    </>
  );
}

export function Paper({
  meta,
  page = "cover",
  sections = [],
  citations = [],
  guides = false,
  children,
  className = "",
  ragged = false,
}: {
  meta: PaperMeta;
  page?: "cover" | "pengantar" | "body" | "pustaka";
  sections?: PaperSection[];
  citations?: { formatted_text: string }[];
  guides?: boolean;
  children?: ReactNode;
  className?: string;
  ragged?: boolean;
}) {
  const initials = (meta.campus || "PT")
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 3)
    .map((w) => w[0].toUpperCase())
    .join("");

  return (
    <div className={`relative ${className}`}>
    <div className="sheet">
      <div className="sheet-body text-[#1b1930]">
        {page === "cover" && (
          <div className="flex h-full flex-col items-center text-center">
            <p className="font-bold" style={{ fontSize: "2.24cqw", letterSpacing: "0.22em" }}>
              MAKALAH
            </p>
            <p style={{ fontSize: "1.85cqw", marginTop: "0.2em" }}>{meta.campus || "Nama Perguruan Tinggi"}</p>
            <div
              className="grid place-items-center border"
              style={{
                width: "17cqw",
                height: "17cqw",
                marginTop: "2.31cqw",
                borderColor: "rgba(39,35,67,0.55)",
                borderWidth: "1.5px",
                fontSize: "4.6cqw",
                fontWeight: 700,
                letterSpacing: "0.05em",
                color: "#272343",
              }}
              aria-hidden
            >
              {initials}
            </div>
            <p
              className="font-bold uppercase"
              style={{ fontSize: "2.39cqw", lineHeight: 1.35, marginTop: "3.1cqw", maxWidth: "100%" }}
            >
              {meta.title || "Judul makalah Anda"}
            </p>
            <div style={{ marginTop: "auto", fontSize: "1.85cqw", lineHeight: 1.55 }}>
              <p>Disusun oleh:</p>
              <p className="font-bold">{meta.author || "Nama Penulis"}</p>
              <p>NIM {meta.nim || "0000000000"}</p>
            </div>
            <p style={{ fontSize: "1.77cqw", marginTop: "2.31cqw" }}>{meta.program || "Program Studi"}</p>
            <p style={{ fontSize: "1.77cqw", marginTop: "1.85cqw" }}>
              {meta.city || "Kota"}, {meta.year || new Date().getFullYear()}
            </p>
          </div>
        )}

        {page === "pengantar" && (
          <div>
            <p className="text-center font-bold" style={{ marginBottom: "1.2em" }}>
              KATA PENGANTAR
            </p>
            <Blocks md={sections.find((s) => s.section_key === "pengantar")?.content_markdown || "Belum ada isi."} />
          </div>
        )}

        {page === "body" && (
          <div className="h-full overflow-hidden">
            {sections.length ? (
              sections.map((s) => (
                <div key={s.section_key}>
                  <p className="text-center font-bold" style={{ marginTop: "0.4em" }}>
                    {s.section_key === "bab1"
                      ? "BAB I PENDAHULUAN"
                      : s.section_key === "bab2"
                        ? "BAB II PEMBAHASAN"
                        : s.section_key === "bab3"
                          ? "BAB III PENUTUP"
                          : s.section_key.toUpperCase()}
                  </p>
                  <Blocks md={s.content_markdown || "Belum ada isi."} ragged={ragged} />
                </div>
              ))
            ) : (
              <p className="text-center" style={{ marginTop: "45%" }}>
                Pilih bab di panel kiri.
              </p>
            )}
          </div>
        )}

        {page === "pustaka" && (
          <div>
            <p className="text-center font-bold" style={{ marginBottom: "1.2em" }}>
              DAFTAR PUSTAKA
            </p>
            {citations.length ? (
              citations.map((c, i) => (
                <p key={i} style={{ paddingLeft: "6.05cqw", textIndent: "-6.05cqw", marginTop: "0.5em", textAlign: "left" }}>
                  {c.formatted_text}
                </p>
              ))
            ) : (
              <p>Belum ada sumber. Tambahkan lewat Citation Manager.</p>
            )}
          </div>
        )}
        {children}
      </div>
    </div>

      {guides && (
        <>
          <div
            className="guide"
            style={{ top: "13.47%", left: "19.05%", right: "14.28%", bottom: "10.1%" }}
          />
          <span className="guide-tag" style={{ top: "6.7%", left: "50%", transform: "translate(-50%, -50%)" }}>
            4 cm atas
          </span>
          <span
            className="guide-tag hidden sm:block"
            style={{ top: "51.7%", left: "19.05%", transform: "translate(calc(-100% - 6px), -50%)" }}
          >
            4 cm
          </span>
          <span
            className="guide-tag hidden sm:block"
            style={{ top: "51.7%", right: "14.28%", transform: "translate(calc(100% + 6px), -50%)" }}
          >
            3 cm
          </span>
          <span className="guide-tag" style={{ bottom: "5%", left: "50%", transform: "translate(-50%, 50%)" }}>
            3 cm bawah
          </span>
        </>
      )}
    </div>
  );
}
