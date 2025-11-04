import React from "react";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata = {
  title: "Intazar Khan Enterprises | Multinational Business Platform",
  description: "Global business management and expansion solutions.",
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main style={{ padding: "2rem", minHeight: "80vh" }}>{children}</main>
        <Footer />
      </body>
    </html>
  );
};

export default Layout;
