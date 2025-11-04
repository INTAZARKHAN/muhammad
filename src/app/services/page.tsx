import React from "react";

const Services = () => {
  return (
    <section style={styles.section}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.title}>Our Global Services</h1>
        <p style={styles.subtitle}>
          Empowering enterprises with cross-border business expertise, digital innovation,
          and sustainable growth strategies.
        </p>
      </div>

      {/* Services Overview */}
      <div style={styles.services}>
        <h2>🌐 What We Offer</h2>
        <div style={styles.grid}>
          <div style={styles.card}>
            <h3>🌍 International Business Consulting</h3>
            <p>
              Expert guidance to help your company expand globally with legal,
              operational, and cultural readiness.
            </p>
          </div>
          <div style={styles.card}>
            <h3>💰 Cross-Border Financial Solutions</h3>
            <p>
              Comprehensive financial planning, investment, and tax strategy
              for global corporations.
            </p>
          </div>
          <div style={styles.card}>
            <h3>🏢 Corporate Expansion Strategy</h3>
            <p>
              Identify new markets, form partnerships, and execute scalable
              expansion plans efficiently.
            </p>
          </div>
          <div style={styles.card}>
            <h3>💻 Digital Transformation</h3>
            <p>
              Modernize operations with AI-driven systems, automation, and
              digital ecosystems for global teams.
            </p>
          </div>
        </div>
      </div>

      {/* Industry Sectors */}
      <div style={styles.industries}>
        <h2>🏭 Industries We Serve</h2>
        <div style={styles.industryGrid}>
          <div style={styles.industryCard}>Finance & Banking</div>
          <div style={styles.industryCard}>Technology & Innovation</div>
          <div style={styles.industryCard}>Manufacturing & Logistics</div>
          <div style={styles.industryCard}>Healthcare & Pharma</div>
          <div style={styles.industryCard}>Retail & E-commerce</div>
          <div style={styles.industryCard}>Energy & Sustainability</div>
        </div>
      </div>

      {/* Global Presence */}
      <div style={styles.presence}>
        <h2>🌎 Our Global Presence</h2>
        <p>
          With offices in <strong>Dubai, London, Singapore, and Toronto</strong>,
          we partner with over <strong>150 clients in 25+ countries</strong>.
          Our local expertise and global vision ensure success anywhere in the world.
        </p>
      </div>

      {/* Call To Action */}
      <div style={styles.cta}>
        <h2>Partner With Intazar Khan Enterprises</h2>
        <p>
          Ready to take your business global? Contact our strategy experts
          and start transforming today.
        </p>
        <a href="mailto:contact@multibiz.com" style={styles.ctaButton}>
          Contact Us
        </a>
      </div>
    </section>
  );
};

export default Services;

// ✅ Inline Styles
const styles: { [key: string]: React.CSSProperties } = {
  section: { fontFamily: "Arial, sans-serif", color: "#222", lineHeight: 1.6 },

  hero: {
    textAlign: "center",
    background: "linear-gradient(135deg, #002b5b, #0055aa)",
    color: "white",
    padding: "4rem 1rem",
  },
  title: { fontSize: "2.3rem", marginBottom: "1rem" },
  subtitle: { fontSize: "1.1rem", maxWidth: "750px", margin: "0 auto" },

  services: { textAlign: "center", padding: "3rem 1rem", backgroundColor: "#f9fafb" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1.5rem",
    marginTop: "2rem",
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "1.5rem",
    backgroundColor: "#fff",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    transition: "transform 0.2s",
  },

  industries: { padding: "3rem 1rem", textAlign: "center" },
  industryGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: "1rem",
    marginTop: "2rem",
  },
  industryCard: {
    backgroundColor: "#003366",
    color: "white",
    padding: "1rem",
    borderRadius: "6px",
    fontWeight: "bold",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },

  presence: {
    backgroundColor: "#eef3f8",
    padding: "3rem 1rem",
    textAlign: "center",
  },

  cta: {
    textAlign: "center",
    padding: "3rem 1rem",
    background: "#003366",
    color: "white",
  },
  ctaButton: {
    backgroundColor: "white",
    color: "#003366",
    padding: "0.8rem 1.6rem",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
    display: "inline-block",
    marginTop: "1rem",
  },
};
