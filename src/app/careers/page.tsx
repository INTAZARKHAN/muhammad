import React from "react";

const Careers = () => {
  return (
    <section style={styles.section}>
      {/* Hero Section */}
      <div style={styles.hero}>
        <h1 style={styles.title}>Careers at Intazar Khan Enterprises</h1>
        <p style={styles.subtitle}>
          Join our global team and be part of a culture that values innovation, diversity, and excellence.
        </p>
        <a href="#jobs" style={styles.ctaButton}>
          Explore Open Positions
        </a>
      </div>

      {/* Culture Section */}
      <div style={styles.culture}>
        <h2>🌍 Our Work Culture</h2>
        <p>
          At <strong>Intazar Khan Enterprises</strong>, we believe in empowering people. 
          We encourage creativity, personal growth, and collaboration across continents. 
          Our employees work in an inclusive environment that nurtures global talent.
        </p>
        <div style={styles.cultureGrid}>
          <div style={styles.cultureCard}>
            <h3>🤝 Collaboration</h3>
            <p>Work with international teams and partners worldwide.</p>
          </div>
          <div style={styles.cultureCard}>
            <h3>🚀 Innovation</h3>
            <p>Drive global progress through technology and creativity.</p>
          </div>
          <div style={styles.cultureCard}>
            <h3>💡 Growth</h3>
            <p>Access professional learning, mentorship, and career mobility.</p>
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div id="jobs" style={styles.jobs}>
        <h2>Current Openings</h2>
        <div style={styles.jobList}>
          <div style={styles.jobCard}>
            <h3>🌐 Global Marketing Specialist</h3>
            <p>
              Develop and manage international marketing campaigns. 
              Ideal for professionals experienced in cross-border business promotion.
            </p>
            <p><strong>Location:</strong> Dubai, UAE</p>
            <a href="mailto:careers@multibiz.com" style={styles.applyButton}>
              Apply Now
            </a>
          </div>

          <div style={styles.jobCard}>
            <h3>💻 Software Engineer (Full Stack)</h3>
            <p>
              Work on scalable enterprise software for our global clients. 
              Must have strong knowledge of React and Node.js.
            </p>
            <p><strong>Location:</strong> Remote / Hybrid</p>
            <a href="mailto:careers@multibiz.com" style={styles.applyButton}>
              Apply Now
            </a>
          </div>

          <div style={styles.jobCard}>
            <h3>📈 Business Development Manager</h3>
            <p>
              Build strategic partnerships and oversee expansion into new markets. 
              Excellent communication and leadership skills required.
            </p>
            <p><strong>Location:</strong> London, UK</p>
            <a href="mailto:careers@multibiz.com" style={styles.applyButton}>
              Apply Now
            </a>
          </div>
        </div>
      </div>

      {/* Employee Benefits */}
      <div style={styles.benefits}>
        <h2>Employee Benefits</h2>
        <ul style={styles.benefitList}>
          <li>✅ Competitive salary and global perks</li>
          <li>🌎 Remote-friendly work culture</li>
          <li>🎓 Continuous training & certifications</li>
          <li>🩺 Health insurance & wellness programs</li>
          <li>💼 International travel opportunities</li>
        </ul>
      </div>

      {/* CTA */}
      <div style={styles.cta}>
        <h2>Ready to Join Our Global Team?</h2>
        <p>
          Send your resume and cover letter to <strong>careers@multibiz.com</strong>.  
          Let is build a future of innovation and global impact together.
        </p>
        <a href="mailto:careers@multibiz.com" style={styles.ctaButtonDark}>
          Apply via Email
        </a>
      </div>
    </section>
  );
};

export default Careers;

// ✅ Inline Styles
const styles: { [key: string]: React.CSSProperties } = {
  section: { fontFamily: "Arial, sans-serif", color: "#222", lineHeight: 1.6 },

  hero: {
    textAlign: "center",
    background: "linear-gradient(135deg, #003366, #0055aa)",
    color: "white",
    padding: "4rem 1rem",
  },
  title: { fontSize: "2.2rem", marginBottom: "1rem" },
  subtitle: { fontSize: "1.1rem", maxWidth: "700px", margin: "0 auto 2rem" },
  ctaButton: {
    backgroundColor: "white",
    color: "#003366",
    padding: "0.8rem 1.6rem",
    borderRadius: "6px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  culture: { padding: "3rem 1rem", textAlign: "center", backgroundColor: "#f8fafc" },
  cultureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "1.5rem",
    marginTop: "2rem",
  },
  cultureCard: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "1rem",
    backgroundColor: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },

  jobs: { textAlign: "center", padding: "3rem 1rem" },
  jobList: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1.5rem",
    marginTop: "1.5rem",
  },
  jobCard: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "1.5rem",
    background: "#fff",
    boxShadow: "0 3px 8px rgba(0,0,0,0.05)",
  },
  applyButton: {
    display: "inline-block",
    marginTop: "1rem",
    background: "#003366",
    color: "white",
    padding: "0.6rem 1.2rem",
    borderRadius: "5px",
    textDecoration: "none",
    fontWeight: "bold",
  },

  benefits: {
    backgroundColor: "#eef2f6",
    padding: "3rem 1rem",
    textAlign: "center",
  },
  benefitList: {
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
  ctaButtonDark: {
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
