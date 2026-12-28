// Alamat backend Express. Diambil dari file .env.local di folder frontend:
// NEXT_PUBLIC_API_URL=http://localhost:5000
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

// Bentuk data yang dikirim backend untuk cek status
export type Tahap = {
  nama: string;
  status: "selesai" | "berjalan" | "menunggu";
  tanggal?: string;
  keterangan?: string;
};

export type Permohonan = {
  nomorPendaftaran: string;
  namaPemohon: string;
  jenisIzin: string;
  tanggalMasuk: string;
  status: "Diproses" | "Perlu Perbaikan" | "Selesai" | "Ditolak";
  perkiraanSelesai?: string;
  tahapan: Tahap[];
};

export type RingkasanPengunjung = {
  hariIni: number;
  mingguIni: number;
  bulanIni: number;
  keseluruhan: number;
};

// Fungsi bantu: memanggil API dan mengubah jawaban error menjadi pesan
async function panggil<T>(path: string, options?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options?.headers },
    });
  } catch {
    throw new Error("Tidak dapat terhubung ke server. Coba lagi nanti.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message ?? "Terjadi kesalahan. Coba lagi nanti.");
  }
  return data as T;
}

export function cekStatus(nomor: string) {
  return panggil<Permohonan>(`/api/permohonan/${encodeURIComponent(nomor)}`);
}

export function kirimAduan(aduan: {
  topik: string;
  nama: string;
  kontak: string;
  nomorPendaftaran: string;
  isi: string;
}) {
  return panggil<{ nomorTiket: string }>("/api/aduan", {
    method: "POST",
    body: JSON.stringify(aduan),
  });
}

export function ambilRingkasanPengunjung() {
  return panggil<RingkasanPengunjung>("/api/pengunjung/ringkasan");
}

export function catatKunjungan(pengunjungId: string) {
  return panggil<{ dihitung: boolean }>("/api/pengunjung/kunjungan", {
    method: "POST",
    body: JSON.stringify({ pengunjungId }),
  });
}

// Menampilkan tanggal gaya Indonesia, misal "15 Des 2026"
export function formatTanggal(iso?: string) {
  if (!iso) return "";
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(iso));
}
