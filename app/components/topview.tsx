import Image from "next/image";
import { FileInput, ShieldCheck } from "lucide-react";
import CekStatus from "./cek-status";
 
export default function top() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <Image
        src="/ampera.png"
        alt=""
        width={1667}
        height={856}
        loading="eager"
        className="pointer-events-none absolute bottom-0 left-1/2 w-[560px] max-w-none -translate-x-1/2 mask-x-from-70% mask-x-to-100% md:w-[700px]"
      />
      <div className="relative mx-auto grid max-w-[1248px] items-center gap-12 px-6 pt-16 pb-65 lg:grid-cols-[1fr_632px]">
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
        <CekStatus />
      </div>
    </section>
  );
}
 