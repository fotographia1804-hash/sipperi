import { CalendarRange, SquareUserRound, User, UserGroup, Users } from "lucide-react";
 
// Example numbers from the design. Replace them with real data later.
const stats = [
  { label: "Hari ini", value: "0000", icon: User },
  { label: "Minggu ini", value: "0000", icon: Users },
  { label: "Bulan ini", value: "000", icon: CalendarRange },
  { label: "Keseluruhan", value: "00000", icon: UserGroup, highlight: true },
];
 
export default function Stat() {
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
          {stats.map((stat) => (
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
                  {stat.value}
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
 