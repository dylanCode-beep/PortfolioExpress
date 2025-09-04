import { Geist, Geist_Mono } from "next/font/google";
import {ChakraProvider} from "@chakra-ui/react"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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

export default function RootLayout({ children }) {

  return (
    <html lang="fr">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ChakraProvider>
        {children}
        </ChakraProvider>
      </body>
    </html>
  );
}
