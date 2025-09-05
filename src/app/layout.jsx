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
  title: "Portfolio Moukoko Nlom",
  description: "Développeur fullstack junior au Cameroun. Découvrez mes projets et services.",
  metadataBase: new URL("https://portfoliomoukokonlom.onrender.com"),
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
