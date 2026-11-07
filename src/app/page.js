import HeroSection from "../components/hero";
import Navbar from "../components/navbar";
import About from "../components/about";
import Project from "../components/project";
import EmailSection from "../components/email";
import Footer from "../components/footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white text-neutral-900 transition-colors dark:bg-black dark:text-white">
      <Navbar />

      <div className="container mx-auto mt-20 px-2 py-8">
        <HeroSection />
        <About />
        <Project />
        <EmailSection />
      </div>
      <Footer />
    </main>
  );
}