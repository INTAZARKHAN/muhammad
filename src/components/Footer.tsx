"use client";
import React from "react";

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.socials}>
          <h4>Follow Us</h4>
          <div style={styles.icons}>
            <a href="https://facebook.com" target="_blank">🌐 Facebook</a>
            <a href="https://twitter.com" target="_blank">🐦 Twitter</a>
            <a href="https://linkedin.com" target="_blank">💼 LinkedIn</a>
            <a href="https://instagram.com" target="_blank">📸 Instagram</a>
            <a href="https://youtube.com" target="_blank">▶️ YouTube</a>
          </div>
        </div>

        <div style={styles.about}>
          <img
            src="/intazar.jpg"
            alt="Founder"
            style={{ width: "80px", height: "80px", borderRadius: "50%" }}
          />
          <p><strong>Intazar Khan Enterprises</strong></p>
          <p>Empowering Global Business Growth</p>
        </div>

        <div style={styles.links}>
          <h4>Quick Links</h4>
          <ul style={{ listStyle:"lines", padding: 0 }}>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/dashboard">Dashboard</a></li>
          </ul>
        </div>
      </div>

      <p style={styles.copy}>
        © {new Date().getFullYear()} Intazar Khan Enterprises | All Rights Reserved
      </p>
    </footer>
  );
};

export default Footer;

const styles: { [key: string]: React.CSSProperties } = {
  footer: {
    background: "#001122",
    color: "white",
    padding: "2rem 1rem",
    textAlign: "center",
  },
  container: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-around",
    gap: "2rem",
    marginBottom: "1rem",
  },
  socials: { flex: "1", minWidth: "200px" },
  icons: { display: "flex", flexDirection: "column", gap: "0.5rem" },
  about: { flex: "1", minWidth: "200px" },
  links: { flex: "1", minWidth: "200px" },
  copy: { fontSize: "0.9rem", marginTop: "1rem", opacity: 0.7 },
};
