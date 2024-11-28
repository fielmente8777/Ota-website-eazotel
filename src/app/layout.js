import { Inter } from "next/font/google";
import "./globals.scss";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer.js";
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "OTA-Form",
  description: "Eazortel form for O.T.A query",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />

        {children}
        <Footer />
      </body>
    </html>
  );
}
