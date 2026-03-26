import ReduxProvider from "@/redux/ReduxProvider";
import { Provider } from "react-redux";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import "./globals.css";

import { Inter, Playfair_Display } from "next/font/google";
import { store } from "@/redux/store";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <ReduxProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ReduxProvider>
      </body>
    </html>
  );
}
