"use client";
 
import { useState } from "react";
import { MapPin, Phone, Send } from "lucide-react";
 
const topics = [
  "Proses lambat",
  "Kendala sistem",
  "Berkas ditolak",
  "Pelayanan petugas",
  "Lainnya",
];
 
const maxLength = 600;
 
const fieldStyle =
  "mt-2 w-full rounded-xl border border-slate-300 bg-page px-4 py-3 font-normal outline-none placeholder:text-slate-500 focus:border-brand";
 
export default function FormKomplain() {
  const [topic, setTopic] = useState(topics[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
 
  return (
    <section id="pengaduan" className="border-t border-slate-200">
      <div className="mx-auto grid max-w-[1248px] gap-12 px-6 py-24 lg:grid-cols-[1fr_664px]">
        {/* Left side: heading and contact details */}
        <div>
          <p className="text-xs font-bold tracking-widest text-brand">
            PENGADUAN
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-[40px] md:leading-tight">
            Ada kendala?
            <br />
            Ceritakan ke kami.
          </h2>
          <p className="mt-4 max-w-[400px] text-slate-600">
            Setiap aduan mendapat nomor tiket dan dibalas melalui email atau
            WhatsApp.
          </p>
 
          <div className="mt-8 space-y-5">
            <div className="flex gap-3">
              <MapPin size={20} className="mt-0.5 shrink-0 text-brand" />
              <div>
                <p>
                  Mal Pelayanan Publik, Jl. Gubernur H.A. Bastari, 15 Ulu,
                  Jakabaring, Palembang 30267
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Senin s.d. Jumat, 08.00 s.d. 15.00 WIB
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone size={20} className="mt-0.5 shrink-0 text-brand" />
              <div>
                <p>(0711) 5620952</p>
                <p className="mt-1 text-sm text-slate-500">
                  Telepon &amp; faks (0711) 5744466
                </p>
              </div>
            </div>
          </div>
        </div>
 
        {/* Right side: the form */}
        <form
          onSubmit={(event) => {
            // Stops the page from reloading. Send the data to the API here later.
            event.preventDefault();
            setSubmitted(true);
          }}
          className="rounded-3xl border border-slate-200 bg-white p-6 text-sm font-semibold md:p-8"
        >
          <fieldset>
            <legend>Topik aduan</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {topics.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={topic === item}
                  onClick={() => setTopic(item)}
                  className={`cursor-pointer rounded-full border px-4 py-2 font-medium ${
                    topic === item
                      ? "border-brand bg-brand text-white"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>
 
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <label>
              Nama lengkap
              <input name="name" type="text" required className={fieldStyle} />
            </label>
            <label>
              Email atau No. WhatsApp
              <input
                name="contact"
                type="text"
                required
                className={fieldStyle}
              />
            </label>
          </div>
 
          <label className="mt-5 block">
            No. pendaftaran{" "}
            <span className="font-normal text-slate-500">(opsional)</span>
            <input
              name="registrationNumber"
              type="text"
              placeholder="SIP-2026-..."
              className={fieldStyle}
            />
          </label>
 
          <label className="mt-5 block">
            Isi aduan
            <textarea
              name="message"
              required
              rows={5}
              maxLength={maxLength}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Jelaskan apa yang terjadi, kapan, dan di tahap mana."
              className={`${fieldStyle} block resize-none`}
            />
          </label>
          <p className="mt-2 text-right text-xs font-normal text-slate-500">
            {message.length}/{maxLength}
          </p>
 
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-[270px] text-xs leading-5 font-normal text-slate-500">
              Data Anda hanya dipakai untuk menindaklanjuti aduan ini.
            </p>
            <button
              type="submit"
              className="flex cursor-pointer items-center gap-2 rounded-full bg-brand px-5 py-3 text-white"
            >
              <Send size={18} />
              Kirim aduan
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
 