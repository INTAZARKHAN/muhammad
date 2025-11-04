import React from "react";

const Contact = () => {
  return (
    <section style={styles.section}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>Contact Intazar Khan Enterprises</h1>
        <p style={styles.subtitle}>
          Reach out to us for partnerships, inquiries, or global business opportunities.
        </p>
      </div>

      {/* Contact Info */}
      <div style={styles.contactInfo}>
        <h2>📞 contact us</h2>
        <p>Email: <a href="abbasnafees682@gmail.com" style={styles.link}>abbasnafees682@gmail.com</a></p>
        <p>Phone: <a href="+923455620621" style={styles.link}>+923455620621</a></p>
        <p>Head Office: London, UK</p>
      </div>

      {/* Social Media Links */}
      <div style={styles.social}>
        <h2>🌐 Connect with Us</h2>
        <div style={styles.socialLinks}>
          <a href="https://www.facebook.com/yourcompany" target="_blank" rel="noopener noreferrer" style={styles.socialButton}>Facebook</a>
          <a href="https://www.twitter.com/yourcompany" target="_blank" rel="noopener noreferrer" style={styles.socialButton}>Twitter</a>
          <a href="https://www.linkedin.com/company/yourcompany" target="_blank" rel="noopener noreferrer" style={styles.socialButton}>LinkedIn</a>
          <a href="https://www.instagram.com/yourcompany" target="_blank" rel="noopener noreferrer" style={styles.socialButton}>Instagram</a>
        </div>
      </div>

      {/* Contact Form */}
      <div style={styles.formSection}>
        <h2>✉️ Send Us a Message</h2>
        <form style={styles.form}>
          <input type="text" placeholder="Your Name" style={styles.input} required />
          <input type="email" placeholder="Your Email" style={styles.input} required />
          <input type="text" placeholder="Subject" style={styles.input} required />
          <textarea placeholder="Message" style={styles.textarea} required />
          <button type="submit" style={styles.button}>Send Message</button>
        </form>
      </div>

      {/* Map Placeholder */}
      <div style={styles.mapSection}>
        <h2>📍 Our Location</h2>
        <div style={styles.mapPlaceholder}>[Google Maps Placeholder]</div>
      </div>
    </section>
  );
};

export default Contact;

// ✅ Inline Styles
const styles: { [key: string]: React.CSSProperties } = {
  section: { fontFamily: "Arial, sans-serif", color: "#222", lineHeight: 1.6 },

  header: {
    textAlign: "center",
    background: "linear-gradient(135deg, #003366, #0055aa)",
    color: "white",
    padding: "3rem 1rem",
  },
  title: { fontSize: "2.2rem", marginBottom: "0.5rem" },
  subtitle: { fontSize: "1.1rem", maxWidth: "700px", margin: "0 auto" },

  contactInfo: {
    textAlign: "center",
    padding: "3rem 1rem",
  },
  link: { color: "#003366", textDecoration: "none", fontWeight: "bold" },

  social: {
    textAlign: "center",
    padding: "3rem 1rem",
    backgroundColor: "#f8fafc",
  },
  socialLinks: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "1rem",
    marginTop: "1rem",
  },
  socialButton: {
    textDecoration: "none",
    color: "white",
    backgroundColor: "#003366",
    padding: "0.6rem 1.2rem",
    borderRadius: "6px",
    fontWeight: "bold",
  },

  formSection: {
    textAlign: "center",
    padding: "3rem 1rem",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    maxWidth: "500px",
    margin: "0 auto",
    gap: "1rem",
  },
  input: {
    padding: "0.8rem",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "1rem",
  },
  textarea: {
    padding: "0.8rem",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "1rem",
    minHeight: "120px",
    resize: "vertical",
  },
  button: {
    padding: "0.8rem 1.2rem",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#003366",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },

  mapSection: {
    textAlign: "center",
    padding: "3rem 1rem",
    backgroundColor: "#eef3f8",
  },
  mapPlaceholder: {
    height: "250px",
    width: "100%",
    maxWidth: "600px",
    margin: "1rem auto",
    backgroundColor: "#ccc",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#666",
    borderRadius: "8px",
  },
};
