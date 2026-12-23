import { Search } from "lucide-react";
 
export default function Syarat() {
  return (
    <section id="syarat" className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-[1248px] px-6 py-24">
        <p className="text-xs font-bold tracking-widest text-brand">
          SYARAT PERIZINAN
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-[40px] md:leading-tight">
          Siapkan berkas sebelum mendaftar
        </h2>
        <p className="mt-4 text-slate-600">
          Cari jenis izin untuk melihat daftar dokumen dan perkiraan lama
          proses.
        </p>
 
        <div className="mt-6 flex items-center gap-3 rounded-2xl border border-slate-200 bg-page px-5 py-4 focus-within:border-brand">
          <Search size={20} className="shrink-0 text-slate-500" />
          <input
            type="text"
            aria-label="Cari jenis izin"
            placeholder="Cari izin, misal: dokter, apotek, reklame"
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-slate-500"
          />
        </div>
 
        {/* The list of permits goes below this line later */}
        <div className="mt-6 border-t border-slate-200" />
      </div>
    </section>
  );
}
 