import Image from "next/image";
 
export default function Footer() {
  return (
    <footer className="bg-[#021c42] px-6 py-10 text-center text-sm text-white">
      <div className="flex items-center justify-center gap-3">
        <Image
          src="/logo_plg.png"
          alt="Logo Kota Palembang"
          width={40}
          height={40}
          className="h-9 w-auto"
        />
        <span className="text-lg font-bold">SIPPERI</span>
      </div>
      <p className="mx-auto mt-4 max-w-[350px] leading-6 text-blue-100">
        Dinas Penanaman Modal dan Pelayanan Terpadu Satu Pintu Kota Palembang.
        Melayani dengan hati.
      </p>
      <p className="mt-6">
        Copyright © 2026 Dinas Komunikasi dan Informatika Kota Palembang
      </p>
    </footer>
  );
}
 