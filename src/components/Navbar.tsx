"use client";
import React from "react";

const Navbar = () => {
  return (
    <header style={styles.header}>
      <h1 style={styles.logo}>🌐 Multinational Business</h1>
      <nav style={styles.nav}>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/services">Services</a>
        <a href="/careers">Careers</a>
        <a href="/contact">Contact</a>
        <a href="/dashboard">Dashboard</a>
      </nav>
    </header>
  );
};

export default Navbar;

const styles: { [key: string]: React.CSSProperties } = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    background: "#002244",
    color: "white",
    flexWrap: "wrap",
  },
  logo: { margin: 0 },
  nav: { display: "flex", gap: "1rem", flexWrap: "wrap" },
};
