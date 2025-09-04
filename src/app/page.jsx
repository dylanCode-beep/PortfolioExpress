import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";
import Contacts from "@/components/Contacts";

export default function Home() {
  return (
    <main>
        <NavBar />
        <Hero />
        <Skills />
        <Portfolio />
        <Contacts />
        <Footer />
    </main>
  );
}
