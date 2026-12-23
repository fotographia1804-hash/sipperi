import Image from "next/image";
 
export default function Navbar() {
  return (
    <header className="bg-navy text-white">
      <nav className="mx-auto flex max-w-[1248px] items-center justify-between px-6 py-5">
        <a href="#" className="flex items-center gap-3">
          <Image
            src="/logo_plg.png"
            alt="Logo Kota Plg"
            width={40}
            height={40}
            className="h-10 w-auto"
          />
          <span>
            <span className="block text-lg leading-tight font-bold">
              SIPPERI
            </span>
            <span className="block text-xs text-blue-100">
              DPMPTSP Kota Palembang
            </span>
          </span>
        </a>
 
        <div className="flex items-center gap-9 text-sm font-medium">
          <a href="#" className="hidden md:block">
            Beranda
          </a>
          <a href="#petunjuk" className="hidden md:block">
            Petunjuk
          </a>
          <a href="#" className="hidden font-semibold md:block">
            Masuk
          </a>
          <a
            href="#"
            className="rounded-full bg-gold px-5 py-3 font-semibold text-navy"
          >
            Daftar Online
          </a>
        </div>
      </nav>
    </header>
  );
}
 