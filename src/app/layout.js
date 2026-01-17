import { Inter } from "next/font/google";
import "./globals.scss";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer.js";
import Script from "next/script";
import Whatsapp from "../components/WhatsApp";
import Call from "../components/Call";
import Salesiq from "../components/zohochatbot/Salesiq";
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "OTA-Form",
  description: "Eazortel form for O.T.A query",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
             (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-WQP86FB5');
            `,
          }}
        />
        <Salesiq/>
      </head>
      <body className={inter.className}>
        <Navbar />

        {children}
        <Whatsapp />
        <Call />
        <Footer />

        <noscript>
          <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WQP86FB5"></iframe>
        </noscript>
      </body>
    </html>
  );
}
