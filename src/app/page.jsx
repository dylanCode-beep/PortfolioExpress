"use client";

import { Box} from "@chakra-ui/react";
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";
import Contacts from "@/components/Contacts";

export const metadata = {
  title: "Portfolio moukoko nlom emmanuel",
  description: "Decouvrez mes projets et comptenecs en developpement web et mobile",
  keywords:['Moukoko Nlom', 'portfolio','React','Next.js','Developpeur cameroun','developpeur freelance '],
  openGraph: {
    title:'Portfolio moukoko nlom emmanuel',
    description:'Decouvrez mes projets et comptenecs en developpement web et mobile',
    url:'https://portfoliomoukokonlom.onrender.com',
    siteName:'Portfolio moukoko nlom emmanuel',
    image:[]
  },
  twitter:'summary_large_image'
};

export default function Home() {
  return (
    <Box  bgColor={'#FAF3C0'}>
        <NavBar />
        <Hero />
        <Skills />
        <Portfolio />
        <Contacts />
        <Footer />
    </Box>
  );
}
