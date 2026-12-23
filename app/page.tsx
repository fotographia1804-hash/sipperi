import Navbar from "./components/navbar";
import Topview from "./components/topview";
import Service from "./components/service";
import Langkah from "./components/langkah";
import Syarat from "./components/syarat";
import Komplen from  "./components/komplen"
import Stat from "./components/stat";
import Footer from "./components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar/>
      <Topview/>
      <Service/>
      <Langkah/>
      <Syarat/>
      <Komplen/>
      <Stat/>
      <Footer/>
    </main>
  );
}