import {
  ArrowRight,
  ArrowUpRight,
  BadgePlus,
  List,
  MessageCircleQuestionMark,
  MessagesSquare,
} from "lucide-react";
 
const services = [
  {
    title: "Cek Status",
    text: "Lihat tahap terbaru permohonan Anda secara langsung.",
    href: "#cek-status",
    icon: BadgePlus,
  },
  {
    title: "Pengaduan",
    text: "Punya keluhan atau aduan? Sampaikan, kami tindak lanjuti.",
    href: "#pengaduan",
    icon: MessagesSquare,
  },
  {
    title: "Syarat Perizinan",
    text: "Cek dokumen yang dibutuhkan sebelum mengajukan.",
    href: "#syarat",
    icon: List,
  },
  {
    title: "Petunjuk & Tutorial",
    text: "Panduan langkah demi langkah dan video pendaftaran.",
    href: "#petunjuk",
    icon: MessageCircleQuestionMark,
  },
];
 
export default function ServiceCards() {
  return (
    // The negative top margin pulls the cards up over the navy area
    <section className="relative mx-auto -mt-16 grid max-w-[1248px] gap-8 px-6 lg:grid-cols-[487px_1fr]">
      {/* Yellow card */}
      <div className="relative flex min-h-[418px] flex-col items-start overflow-hidden rounded-3xl bg-gold p-8 text-navy">
        <p className="text-xs font-bold tracking-widest">DAFTAR ONLINE</p>
        <h2 className="mt-3 text-3xl leading-tight font-bold tracking-tight">
          Ajukan izin
          <br />
          baru dari rumah
        </h2>
        <p className="mt-4 max-w-xs">
          Tidak perlu datang ke kantor untuk mendaftar. Siapkan KTP dan dokumen
          persyaratan dalam format digital.
        </p>
        <a
          href="#"
          className="relative z-10 mt-auto flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-white"
        >
          Mulai pendaftaran
          <ArrowUpRight size={16} />
        </a>
      </div>
 
      {/* White list card */}
      <div className="divide-y divide-slate-200 rounded-3xl border border-slate-100 bg-white px-6 text-slate-900">
        {services.map((service) => (
          <a
            key={service.title}
            href={service.href}
            className="flex items-center gap-4 py-6"
          >
            <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-soft text-brand">
              <service.icon size={24} />
            </span>
            <span className="flex-1">
              <span className="block text-lg font-bold">{service.title}</span>
              <span className="block text-sm text-slate-600">
                {service.text}
              </span>
            </span>
            <ArrowRight size={20} className="shrink-0 text-slate-500" />
          </a>
        ))}
      </div>
    </section>
  );
}
 