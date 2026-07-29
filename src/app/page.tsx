import About from "@/components/About";
import Career from "@/components/Career";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Education />
        <Career />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
