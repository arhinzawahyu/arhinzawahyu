export type ProgramStatus = "Terlaksana" | "Berjalan" | "Terjadwal";

export type DivisiSlug =
  | "semua"
  | "rdk"
  | "psdm"
  | "kominfo"
  | "humas-advokasi"
  | "bph";

export type DivisiSlugAktif = Exclude<DivisiSlug, "semua">;

export interface HeroSlideItem {
  id: string;
  imageUrl: string;
  mobileImageUrl?: string;
  imageAlt: string;
  caption: string;
}

export interface ProgramKerjaItem {
  id: string;
  code: string;
  title: string;
  divisiSlug: DivisiSlugAktif;
  divisiLabel: string;
  status: ProgramStatus;
  periode: string;
  featured: boolean;
  ringkas: string;
  latarBelakang: string;
  tujuan: string[];
  luaran: string;
  penanggungJawab: string;
  tahapan: Array<{ label: string; waktu: string }>;
}

export interface DivisiItem {
  slug: DivisiSlugAktif;
  shortName: string;
  fullName: string;
  isCoreHighlight: boolean;
  koordinator: string;
  mandate: string;
  focusAreas: string[];
}

export interface VisiMisiData {
  visi: string;
  misi: string[];
  mandatRdk: string;
}

export interface AspirasiFormPayload {
  nama: string;
  nim: string;
  kategori: string;
  pesan: string;
}

export interface FilterState {
  divisi: DivisiSlug;
  status: ProgramStatus | "semua";
}
