import Image from "next/image";
import HeroSection from "./components/hero";
import Navbar from "./components/navbar";
import About from "./components/about";

export default function Home() {
  return (
      <main className="flex min-h-screen flex-col bg-gray-900">
         <Navbar />
      <div className="container mt-20 mx-auto px-2 py-8 ">
         < HeroSection />
          <About />
      </div>
      </main>

  );
}
