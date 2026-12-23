import { Download } from "lucide-react";
 
const langkah = [
  {
    title: "Buat akun",
    text: "Buat akun untuk mengakses layanan perizinan dan menyimpan data pengajuan.",
  },
  {
    title: "Pilih perizinan",
    text: "Pilih jenis perizinan yang sesuai dengan kebutuhan Anda.",
  },
  {
    title: "Unggah dokumen persyaratan",
    text: "Unggah dokumen pendukung sesuai persyaratan yang diminta.",
  },
  {
    title: "Perizinan selesai",
    text: "Pengajuan selesai. Tunggu proses verifikasi dan penerbitan izin.",
  },
];
 
export default function Steps() {
  return (
    <section
      id="petunjuk"
      className="mx-auto max-w-[1248px] px-6 pt-24 pb-20"
    >
      <p className="text-xs font-bold tracking-widest text-brand">
        PETUNJUK PENDAFTARAN
      </p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-[40px] md:leading-tight">
        Empat langkah sampai SK di tangan
      </h2>
 
      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_516px]">
        {/* Left side: the four steps */}
        <ol className="space-y-8 lg:pt-4">
          {langkah.map((step, index) => (
            <li key={step.title} className="flex gap-6">
              <span className="w-12 shrink-0 text-right text-3xl font-extrabold text-[#c9dbfb]">
                0{index + 1}
              </span>
              <div>
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-1 max-w-[470px] text-slate-600">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
 
        {/* vidio*/}
        <div>
          <div className="aspect-[4/3] rounded-3xl bg-black" />
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
            <span className="text-slate-600">Lebih suka membaca?</span>
            <a
              href="#"
              className="flex items-center gap-2 font-semibold text-brand"
            >
              <Download size={16} />
              Unduh panduan PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
 