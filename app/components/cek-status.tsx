"use client";

import { useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { cekStatus, type Permohonan } from "../lib/api";
import StatusResult from "./status-results";

const examples = ["SIP-2026-004127", "SIP-2026-003981", "SIP-2026-004210"];

// kotak cek status di bagian atas halaman
export default function CekStatus() {
  const [nomor, setNomor] = useState("");
  const [hasil, setHasil] = useState<Permohonan | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // dipanggil kalo tombol Lacak ditekan atau contoh nomor diklik
  async function lacak(nomorDicari: string) {
    const bersih = nomorDicari.trim();
    if (!bersih) {
      setError("Masukkan nomor pendaftaran dulu.");
      setHasil(null);
      return;
    }
    setLoading(true);
    setError("");
    setHasil(null);
    try {
      setHasil(await cekStatus(bersih));
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      id="cek-status"
      className="min-w-0 rounded-3xl bg-white p-6 text-slate-900 shadow-2xl md:p-8"
    >
      <h2 className="text-2xl font-bold tracking-tight">
        Cek status permohonan
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Masukkan nomor pendaftaran yang tertera di Bukti Penerimaan (BP).
      </p>

      <form
        onSubmit={(event) => {
          event.preventDefault(); // supaya halaman tidak reload
          lacak(nomor);
        }}
        className="mt-6 flex items-center gap-3 rounded-full border border-slate-200 bg-soft p-1.5 pl-5"
      >
        <Search size={20} className="shrink-0 text-slate-500" />
        <input
          type="text"
          aria-label="Nomor pendaftaran"
          placeholder="Contoh: SIP-2026-004127"
          value={nomor}
          onChange={(event) => setNomor(event.target.value)}
          className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="flex cursor-pointer items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
        >
          {loading ? "Mencari..." : "Lacak"}
          <ArrowRight size={16} />
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-500">Coba contoh:</span>
        {examples.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => {
              setNomor(example);
              lacak(example);
            }}
            className="cursor-pointer rounded-full bg-slate-200/70 px-3 py-2 font-medium hover:bg-slate-200"
          >
            {example}
          </button>
        ))}
      </div>

      {/* Pesan jika nomor tidak ditemukan atau server mati */}
      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {/* Hasil pencarian, muncul sebagai popup */}
      {hasil && <StatusResult data={hasil} onClose={() => setHasil(null)} />}
    </div>
  );
}
