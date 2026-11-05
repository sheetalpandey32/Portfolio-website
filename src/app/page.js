import Image from "next/image";
import HeroSection from "../components/hero";
import Navbar from "../components/navbar";
import About from "../components/about";
import Project from "../components/project";
import EmailSection from "../components/email";
import Footer from "../components/footer";

export default function Home() {
  return (
      <main className="flex min-h-screen flex-col bg-black">
         <Navbar />
      <div className="container mt-20 mx-auto px-2 py-8 ">
         < HeroSection />
          <About />
          <Project />
          <EmailSection />
      </div>
      <Footer />
      </main>

  );
}
