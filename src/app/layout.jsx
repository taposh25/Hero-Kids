
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import NextAuthProvider from "@/provider/NextAuthProvider";

export const fontBangla = localFont({
  src: "./../fonts/mayaboti-normal.ttf",
});

export const metadata = {
  metadataBase: new URL("https://hero-kidzz-one.vercel.app"),
  title: {
    default: "Hero Kidzz | Educational Toys & Learning Kits for Kids",
    template: "%s | Hero Kidzz",
  },
  description:
    "Hero Kidzz provides premium educational toys, flash cards, and learning kits to help children grow smarter through fun and creativity.",
  keywords: [
    "educational toys",
    "kids learning toys",
    "flash cards for kids",
    "children toys Bangladesh",
    "Hero Kidzz",
  ],
  authors: [{ name: "Hero Kidzz" }],
  creator: "Hero Kidzz",
  publisher: "Hero Kidzz",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: "Hero Kidzz",
    url: "https://www.hero-kidzz.com",
    title: "Hero Kidzz | Educational Toys & Learning Kits",
    description:
      "Smart learning toys and educational products designed for kids.",
    images: [
      {
        url: "https://ibb.co.com/Mxqyk15L",
        width: 1200,
        height: 630,
        alt: "Hero Kidzz Educational Toys Homepage",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hero Kidzz | Educational Toys for Kids",
    description:
      "Premium educational toys and learning kits for kids.",
    images: ["https://ibb.co.com/Mxqyk15L"],
  },
  icons: {
    icon: "https://ibb.co.com/TZ2Tn1p",
    apple: "https://ibb.co.com/TZ2Tn1p",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <NextAuthProvider>
          <header className="py-2 md:w-11/12 mx-auto">
            <Navbar />
          </header>

          <main className="py-2 md:w-11/12 mx-auto min-h-[calc(100vh-302px)]">
            {children}
          </main>

          <footer>
            <Footer />
          </footer>
        </NextAuthProvider>
      </body>
    </html>
  );
}
