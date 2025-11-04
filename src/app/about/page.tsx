import React from "react";

const About = () => {
  return (
    <section style={styles.section}>
      {/* About Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>About Intazar Khan Enterprises</h1>
        <p style={styles.subtitle}>
          A Global Vision. A Local Impact. A Future Built on Innovation.
        </p>
      </div>

      {/* Company Overview */}
      <div style={styles.content}>
        <h2>Who We Are</h2>
        <p>
          Intazar Khan Enterprises is a multinational organization dedicated to
          connecting businesses across continents through strategy, innovation,
          and collaboration. Founded with a vision to empower global trade, we
          help enterprises navigate complex markets and build sustainable
          international growth.
        </p>
      </div>

      {/* Mission & Vision */}
      <div style={styles.missionVision}>
        <div style={styles.card}>
          <h3>🎯 Our Mission</h3>
          <p>
            To drive business excellence worldwide by offering transformative
            strategies, data-driven insights, and operational excellence.
          </p>
        </div>
        <div style={styles.card}>
          <h3>🌍 Our Vision</h3>
          <p>
            To become the world is most trusted platform for business expansion,
            digital innovation, and sustainable enterprise growth.
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div style={styles.values}>
        <h2>Our Core Values</h2>
        <div style={styles.valueGrid}>
          <div style={styles.valueBox}>
            <h4>🤝 Integrity</h4>
            <p>We build partnerships on trust and transparency.</p>
          </div>
          <div style={styles.valueBox}>
            <h4>🚀 Innovation</h4>
            <p>We constantly evolve to stay ahead in a changing world.</p>
          </div>
          <div style={styles.valueBox}>
            <h4>🌱 Sustainability</h4>
            <p>We promote responsible growth and eco-conscious solutions.</p>
          </div>
          <div style={styles.valueBox}>
            <h4>💼 Excellence</h4>
            <p>We deliver results that exceed expectations.</p>
          </div>
        </div>
      </div>

      {/* Leadership Section */}
      <div style={styles.leadership}>
        <h2>Leadership & Culture</h2>
        <p>
          Led by <strong>Intazar Khan</strong>, our leadership team combines
          decades of international business experience. We foster a culture of
          creativity, learning, and collaboration, empowering every team member
          to contribute to global success.
        </p>
        <img
          src="/mypic.jpg"
          alt="Founder Intazar Khan"
          style={styles.founderImage}
        />
        <p style={styles.founderCaption}>
          <strong>Intazar Khan</strong> — Founder & CEO
        </p>
      </div>

      {/* Global Presence */}
      <div style={styles.presence}>
        <h2>Global Presence</h2>
        <p>
          With offices and partnerships across Asia, Europe, and North America,
          Intazar Khan Enterprises supports organizations across multiple
          industries including finance, technology, logistics, and consultancy.
        </p>
        <ul style={styles.officeList}>
          <li>🇬🇧 London, United Kingdom (Headquarters)</li>
          <li>🇺🇸 New York, USA</li>
          <li>🇦🇪 Dubai, UAE</li>
          <li>🇸🇬 Singapore</li>
          <li>🇵🇰 Islamabad, Pakistan</li>
        </ul>
      </div>

      {/* Call To Action */}
      <div style={styles.cta}>
        <h2>Work With Us</h2>
        <p>
          Partner with a trusted multinational leader and grow your business
          globally. Let is build success — together.
        </p>
        <a href="/contact" style={styles.ctaButton}>
          Contact Us Today
        </a>
      </div>
    </section>
  );
};

export default About;

// ✅ Inline Styles
const styles: { [key: string]: React.CSSProperties } = {
  section: { fontFamily: "Arial, sans-serif", color: "#222", lineHeight: 1.6 },

  header: {
    textAlign: "center",
    background: "linear-gradient(135deg, #002244, #004488)",
    color: "white",
    padding: "4rem 1rem",
  },
  title: { fontSize: "2.4rem", marginBottom: "0.5rem" },
  subtitle: { fontSize: "1.2rem", opacity: 0.9 },

  content: {
    maxWidth: "800px",
    margin: "2rem auto",
    textAlign: "center",
    padding: "0 1rem",
  },

  missionVision: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "1.5rem",
    margin: "3rem 0",
    padding: "0 1rem",
  },
  card: {
    background: "#f8fafc",
    padding: "1.5rem",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
    maxWidth: "350px",
    textAlign: "center",
  },

  values: {
    backgroundColor: "#eef2f6",
    padding: "3rem 1rem",
    textAlign: "center",
  },
  valueGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "1.5rem",
    marginTop: "1rem",
  },
  valueBox: {
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "1rem",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },

  leadership: {
    textAlign: "center",
    padding: "3rem 1rem",
  },
  founderImage: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    marginTop: "1rem",
  },
  founderCaption: {
    marginTop: "0.5rem",
    fontWeight: "bold",
  },

  presence: {
    textAlign: "center",
    padding: "3rem 1rem",
    background: "#f8fafc",
  },
  officeList: {
    listStyle: "none",
    padding: 0,
    marginTop: "1rem",
    lineHeight: 1.8,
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
    marginTop: "1rem",
    display: "inline-block",
  },
};