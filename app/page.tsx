import Navbar from "@/components/Navbat";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";



export default function Home() {
  return (
    <main className="bg-slate-950 text-white min-h-screen scroll-smooth">
       <Navbar />
       <Hero />
       <About />
       <Skills />
       <Projects />
       <Contact />
       <Footer/>
    </main>
  );
}
