import { useEffect, useRef } from "react";
import { formatTanggal, type Permohonan } from "../lib/api";

// judul popup untuk setiap status
const judul: Record<Permohonan["status"], string> = {
  Diproses: "Permohonan Anda sedang diproses",
  "Perlu Perbaikan": "Permohonan Anda perlu diperbaiki",
  Selesai: "Permohonan Anda sudah selesai",
  Ditolak: "Permohonan Anda ditolak",
};

// teks di bawah tahap yang sedang aktif
const labelAktif: Record<Permohonan["status"], string> = {
  Diproses: "Sedang diproses",
  "Perlu Perbaikan": "Perlu perbaikan",
  Selesai: "Selesai",
  Ditolak: "Ditolak",
};

export default function StatusResult({
  data,
  onClose,
}: {
  data: Permohonan;
  onClose: () => void;
}) {
  const popup = useRef<HTMLDialogElement>(null);

  // buka popup begitu hasil pencarian datang
  useEffect(() => {
    popup.current?.showModal();
    popup.current?.focus();
    popup.current?.scrollTo(0, 0); // di HP, mulai dari bagian atas popup
  }, []);

  const jumlahTahap = data.tahapan.length;
  const tahapAktif = data.tahapan.find((tahap) => tahap.status === "berjalan");
  // cek tahap ke berapa sekarang, misal 3 (dari 4)
  const tahapKe = data.tahapan.filter(
    (tahap) => tahap.status !== "menunggu",
  ).length;
  const tahapTerkini = tahapAktif ?? data.tahapan[tahapKe - 1];
  const ditolak = data.status === "Ditolak";

  return (
    <dialog
      ref={popup}
      tabIndex={-1}
      aria-labelledby="judul-status"
      onClose={onClose}
      onClick={(event) => {
        //k lik di luar kotak putih nutup popup
        if (event.target === popup.current) popup.current.close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-[718px] rounded-3xl bg-white text-slate-900 shadow-2xl outline-none backdrop:bg-[#021c42]/60 backdrop:backdrop-blur-[2px]"
    >
      <div className="p-6 md:p-8">
        <p className="text-xs font-bold tracking-widest text-brand">
          STATUS PERMOHONAN
        </p>
        <h2
          id="judul-status"
          className="mt-3 text-2xl font-bold tracking-tight md:text-[32px] md:leading-tight"
        >
          {judul[data.status]}
        </h2>
        <p className="mt-3 text-slate-600">
          Lihat nomor permohonan, jenis izin, dan tahapan yang sedang berjalan.
        </p>

        {/* ringkasan permohonan */}
        <dl className="mt-6 grid gap-x-6 gap-y-4 rounded-2xl border border-slate-200 bg-page p-5 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-slate-500">Nomor permohonan</dt>
            <dd className="mt-1 font-semibold">{data.nomorPendaftaran}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Jenis izin</dt>
            <dd className="mt-1 font-semibold">{data.jenisIzin}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Status terkini</dt>
            <dd className="mt-1 font-semibold">{tahapTerkini?.nama}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Tanggal diajukan</dt>
            <dd className="mt-1 font-semibold">
              {formatTanggal(data.tanggalMasuk)}
            </dd>
          </div>
        </dl>

        {/* tahapan pengajuan */}
        <div className="mt-6 flex items-center justify-between text-sm">
          <h3 className="font-bold">Tahapan pengajuan</h3>
          <p className="text-slate-500">
            {tahapKe} dari {jumlahTahap} tahap
          </p>
        </div>
        <div className="mt-4 flex gap-3" aria-hidden="true">
          {data.tahapan.map((tahap, index) => (
            <span
              key={tahap.nama}
              className={`h-1 w-6 rounded-full ${
                index < tahapKe ? "bg-brand" : "bg-[#d7d7d7]"
              }`}
            />
          ))}
        </div>
        <ol className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {data.tahapan.map((tahap, index) => {
            const aktif = tahap.status === "berjalan";
            const selesai = tahap.status === "selesai";
            return (
              <li key={tahap.nama} className="text-sm">
                <span
                  className={`flex size-7 items-center justify-center rounded-full text-xs font-bold ${
                    selesai
                      ? "bg-brand text-white"
                      : aktif && ditolak
                        ? "bg-red-600 text-white"
                        : aktif
                          ? "bg-gold text-navy"
                          : "bg-[#d7d7d7] text-slate-600"
                  }`}
                >
                  {index + 1}
                </span>
                <p className="mt-3 font-semibold">{tahap.nama}</p>
                <p
                  className={`mt-1 ${
                    aktif && ditolak
                      ? "text-red-600"
                      : aktif
                        ? "text-gold"
                        : "text-slate-500"
                  }`}
                >
                  {selesai
                    ? "Selesai"
                    : aktif
                      ? labelAktif[data.status]
                      : "Belum tercapai"}
                </p>
              </li>
            );
          })}
        </ol>

        {/* informasi proses, diambil dari keterangan tahap di database */}
        <div className="mt-6 rounded-2xl bg-[#eaf2fd] p-4 text-sm">
          <h3 className="font-bold text-navy">Informasi proses</h3>
          <p className="mt-2 leading-6 text-slate-600">
            {tahapTerkini?.keterangan ??
              `Permohonan Anda berada di tahap ${tahapTerkini?.nama}.`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => popup.current?.close()}
          className="mt-6 w-full cursor-pointer rounded-full border-2 border-brand py-2.5 font-semibold text-brand hover:bg-soft"
        >
          Tutup
        </button>
      </div>
    </dialog>
  );
}
