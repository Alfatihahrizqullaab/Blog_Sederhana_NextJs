import { ReactNode } from "react";
import Navbar from "../components/Navbar";
import { roboto } from "./fonts";
import "./globals.css";

export const metadata = {
  title: {
    default: "Situ Next JS",
    template: "%s | Situs Next Js",
  },
  description: "Belajar NEXT JS dari dasar",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} font-display bg-gray-100 flex flex-col px-4 py-4 min-h-screen`}>
        
        <header>
          <Navbar />
        </header>

        <main className="py-3 grow">
          {children}
        </main>

        <footer className="border-t py-3 text-center text-xs">
          [footer]
        </footer>

      </body>
    </html>
  );
}
