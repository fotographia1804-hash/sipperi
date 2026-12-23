import { ArrowRight, FileInput, Search, ShieldCheck } from "lucide-react";
 
const examples = ["SIP-2026-004127", "SIP-2026-003981", "SIP-2026-004210"];
 
export default function top() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1248px] items-center gap-12 px-6 pt-16 pb-32 lg:grid-cols-[1fr_632px]">
        {/* Left side: heading and buttons */}
        <div>
          <p className="text-xs font-bold tracking-widest text-gold">
            SISTEM INFORMASI PELAYANAN PERIZINAN
          </p>
          <h1 className="mt-4 max-w-md text-4xl leading-[1.15] font-bold tracking-tight md:text-[56px]">
            Urus izin tanpa antre. <span className="text-gold">Pantau</span>{" "}
            kapan saja.
          </h1>
          <p className="mt-6 max-w-md text-lg text-blue-100">
            Daftar, unggah berkas, dan lacak permohonan izin di DPMPTSP Kota
            Palembang dari mana pun.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 text-sm font-semibold">
            <a
              href="#"
              className="flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-navy"
            >
              <FileInput size={18} />
              Ajukan permohonan
            </a>
            <a
              href="#syarat"
              className="rounded-full border-2 border-navy-line px-5 py-3"
            >
              Lihat syarat
            </a>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-blue-100">
            <ShieldCheck size={16} className="text-gold" />
            Layanan resmi Pemerintah Kota Palembang
          </p>
        </div>
 
        {/* Right side: status check box */}
        <div
          id="cek-status"
          className="rounded-3xl bg-white p-6 text-slate-900 shadow-2xl md:p-8"
        >
          <h2 className="text-2xl font-bold tracking-tight">
            Cek status permohonan
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Masukkan nomor pendaftaran yang tertera di Bukti Penerimaan (BP).
          </p>
 
          <div className="mt-6 flex items-center gap-3 rounded-full border border-slate-200 bg-soft p-1.5 pl-5">
            <Search size={20} className="shrink-0 text-slate-500" />
            <input
              type="text"
              aria-label="Nomor pendaftaran"
              placeholder="Contoh: SIP-2026-004127"
              className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-500"
            />
            <button
              type="button"
              className="flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white"
            >
              Lacak
              <ArrowRight size={16} />
            </button>
          </div>
 
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-500">Coba contoh:</span>
            {examples.map((example) => (
              <span
                key={example}
                className="rounded-full bg-slate-200/70 px-3 py-2 font-medium"
              >
                {example}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
 