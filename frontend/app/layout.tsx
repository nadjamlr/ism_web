import type { Metadata } from "next";
import { Inter, Red_Hat_Display } from "next/font/google";
import "./globals.css";
import 'leaflet/dist/leaflet.css'
import HeaderNav from "@/components/HeaderNav";
import Footer from "@/components/Footer";


const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap'
})

const redhat = Red_Hat_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-redhat'
})


export const metadata: Metadata = {
  title: "ISM ImmoService Müller",
  description: "Ihr Immobilienmakler in München und Umgebung",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${inter.className} ${redhat.variable}`}>
      <body className={inter.className}>
        <HeaderNav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
