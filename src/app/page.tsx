import React from "react";

const Home = () => {
  return (
    <section style={styles.section}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.heroTitle}>Welcome to Intazar Khan Enterprises</h1>
        <p style={styles.heroText}>
          Empowering global growth through innovative business strategies,
          digital transformation, and cross-border collaboration.
        </p>
        <a href="/contact" style={styles.ctaButton}>
          Get in Touch
        </a>
      </div>

      {/* Mission & Vision */}
      <div style={styles.infoSection}>
        <h2>Our Mission & Vision</h2>
        <p>
          Our mission is to build sustainable international partnerships,
          accelerate business development, and provide scalable solutions for
          global enterprises.
        </p>
      </div>

      {/* Features Section */}
      <div style={styles.features}>
        <h2>What We Offer</h2>
        <div style={styles.featureGrid}>
          <div style={styles.featureBox}>
            <h3>🌍 Global Strategy</h3>
            <p>
              Expand your business into new markets with our world-class
              consulting and partnerships.
            </p>
          </div>
          <div style={styles.featureBox}>
            <h3>💡 Innovation & Technology</h3>
            <p>
              We integrate cutting-edge technology to streamline your business
              operations across regions.
            </p>
          </div>
          <div style={styles.featureBox}>
            <h3>🤝 Business Networking</h3>
            <p>
              Connect with international investors and industry leaders
              worldwide.
            </p>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <div style={styles.stats}>
        <div style={styles.statBox}>
          <h3>50+</h3>
          <p>Countries Served</p>
        </div>
        <div style={styles.statBox}>
          <h3>500+</h3>
          <p>Global Clients</p>
        </div>
        <div style={styles.statBox}>
          <h3>120+</h3>
          <p>Successful Projects</p>
        </div>
      </div>

      {/* Testimonials */}
      <div style={styles.testimonials}>
        <h2>What Our Partners Say</h2>
        <blockquote style={styles.quote}>
          “Intazar Khan Enterprises transformed our international expansion
          strategy and boosted our revenue by 200% within a year.”
          <br /> — CEO, GlobalTech Solutions
        </blockquote>
        <blockquote style={styles.quote}>
          “Their consultancy and vision helped us set up operations in 5
          countries seamlessly.”
          <br /> — Director, EuroTrade Inc.
        </blockquote>
      </div>

      {/* CTA */}
      <div style={styles.ctaSection}>
        <h2>Ready to Grow Globally?</h2>
        <p>
          Partner with us and take your business beyond borders. Let’s shape the
          future together.
        </p>
        <a href="/contact" style={styles.ctaButtonDark}>
          Contact Our Team
        </a>
      </div>
    </section>
  );
};

export default Home;

// ✅ Inline Styles
const styles: { [key: string]: React.CSSProperties } = {
  section: { fontFamily: "Arial, sans-serif", color: "#222" },

  // Hero Section
  hero: {
    background: "linear-gradient(135deg, #003366, #0055aa)",
    color: "white",
    textAlign: "center",
    padding: "4rem 2rem",
  },
  heroTitle: { fontSize: "2.5rem", marginBottom: "1rem" },
  heroText: { maxWidth: "600px", margin: "auto", marginBottom: "2rem" },
  ctaButton: {
    backgroundColor: "white",
    color: "#003366",
    padding: "0.8rem 1.6rem",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  // Mission
  infoSection: {
    textAlign: "center",
    padding: "3rem 1rem",
    backgroundColor: "#f8fafc",
  },

  // Features
  features: {
    textAlign: "center",
    padding: "3rem 1rem",
  },
  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1.5rem",
    marginTop: "1.5rem",
  },
  featureBox: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "1.5rem",
    backgroundColor: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },

  // Stats
  stats: {
    display: "flex",
    justifyContent: "space-around",
    flexWrap: "wrap",
    padding: "2rem 1rem",
    background: "#002244",
    color: "white",
  },
  statBox: {
    textAlign: "center",
    minWidth: "120px",
    margin: "1rem",
  },

  // Testimonials
  testimonials: {
    textAlign: "center",
    padding: "3rem 1rem",
    backgroundColor: "#f4f6f8",
  },
  quote: {
    fontStyle: "italic",
    maxWidth: "600px",
    margin: "1rem auto",
    borderLeft: "4px solid #0055aa",
    paddingLeft: "1rem",
  },

  // CTA
  ctaSection: {
    textAlign: "center",
    padding: "3rem 1rem",
    background: "#003366",
    color: "white",
  },
  ctaButtonDark: {
    backgroundColor: "white",
    color: "#003366",
    padding: "0.8rem 1.6rem",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
  },
};
