import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
 
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});
 
export const metadata: Metadata = {
  title: "SIPPERI - DPMPTSP Kota Palembang",
  description: "Sistem Informasi Pelayanan Perizinan Kota Palembang",
};
 
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${figtree.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
 