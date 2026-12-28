"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarRange, SquareUserRound, User, UserGroup, Users } from "lucide-react";
import {
  ambilRingkasanPengunjung,
  catatKunjungan,
  type RingkasanPengunjung,
} from "../lib/api";

// ngambil ID acak pengunjung yang disimpan di browser,
// supaya orang yang sama hanya dihitung sekali per hari
function ambilPengunjungId() {
  let id = localStorage.getItem("sipperi-pengunjung");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("sipperi-pengunjung", id);
  }
  return id;
}
 
// Example numbers from the design. Replace them with real data later.
const stats = [
  { label: "Hari ini", value: "0000", icon: User },
  { label: "Minggu ini", value: "0000", icon: Users },
  { label: "Bulan ini", value: "000", icon: CalendarRange },
  { label: "Keseluruhan", value: "00000", icon: UserGroup, highlight: true },
];
 
// animations, kalo mau diapus line 158 ganti: {angka ? angka[index].toLocaleString("id-ID") : stat.value}
const DURASI = 1500;

function Animate({ nilai }: { nilai: number }) {
  const [tampil, setTampil] = useState(0);
  const terakhir = useRef(0); 
  const elemen = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const target = elemen.current;
    if (!target) return;

    let frame = 0;

    const tanpaAnimasi = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    function mulai() {
      const awal = terakhir.current;
      const waktuMulai = performance.now();

      function langkah(sekarang: number) {
        const lewat = Math.max(0, sekarang - waktuMulai);
        const progres = tanpaAnimasi ? 1 : Math.min(lewat / DURASI, 1);
        const halus = 1 - (1 - progres) ** 3; // cepat di awal, pelan di akhir
        terakhir.current = Math.round(awal + (nilai - awal) * halus);
        setTampil(terakhir.current);
        if (progres < 1) frame = requestAnimationFrame(langkah);
      }
      frame = requestAnimationFrame(langkah);
    }

    const pengamat = new IntersectionObserver(([hasil]) => {
      if (hasil.isIntersecting) {
        pengamat.disconnect();
        mulai();
      }
    });
    pengamat.observe(target);

    return () => {
      pengamat.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [nilai]);

  return (
    <span ref={elemen} className="tabular-nums">
      {tampil.toLocaleString("id-ID")}
    </span>
  );
}

export default function Stat() {
  const [data, setData] = useState<RingkasanPengunjung | null>(null);

  useEffect(() => {
    const muat = () =>
      ambilRingkasanPengunjung()
        .then(setData)
        .catch(() => {}); // jika server mati, angka di atas tetap dipakai

    // Catat kunjungan ini dulu, lalu ambil ringkasannya
    catatKunjungan(ambilPengunjungId()).catch(() => {}).finally(muat);

    // Perbarui angka setiap 60 detik
    const timer = setInterval(muat, 60_000);
    return () => clearInterval(timer);
  }, []);

  // Angka dari database, urutannya sama dengan daftar stats di atas
  const angka = data && [
    data.hariIni,
    data.mingguIni,
    data.bulanIni,
    data.keseluruhan,
  ];

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-[1248px] px-6 py-20">
        <p className="text-xs font-bold tracking-widest text-brand">
          STATISTIK LAYANAN
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-[40px] md:leading-tight">
          Ringkasan pengunjung SIPPERI
        </h2>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
          <p className="text-slate-600">
            Jumlah pengguna yang mengakses layanan perizinan SIPPERI.
          </p>
          <p className="flex items-center gap-2 rounded-full bg-[#e6f0ff] px-4 py-2 text-xs font-semibold text-navy">
            <span className="size-2 rounded-full bg-brand" />
            Data diperbarui otomatis
          </p>
        </div>
 
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`flex min-h-[174px] flex-col justify-between rounded-3xl border p-6 shadow-md shadow-slate-200/60 ${
                stat.highlight
                  ? "border-navy bg-navy text-white"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex items-center justify-between">
                <p
                  className={
                    stat.highlight ? "text-blue-100" : "text-slate-600"
                  }
                >
                  {stat.label}
                </p>
                <span
                  className={`flex size-10 items-center justify-center rounded-full ${
                    stat.highlight
                      ? "bg-white/15 text-white"
                      : "bg-[#e6f0ff] text-brand"
                  }`}
                >
                  <stat.icon size={18} />
                </span>
              </div>
              <p className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold tracking-tight">
                  {angka ? <Animate nilai={angka[index]} /> : stat.value}
                </span>
                <span
                  className={`text-sm ${
                    stat.highlight ? "text-blue-100" : "text-slate-600"
                  }`}
                >
                  pengguna
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 