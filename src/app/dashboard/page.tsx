import React from "react";

const Dashboard = () => {
  return (
    <section style={styles.section}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>Business Dashboard</h1>
        <p style={styles.subtitle}>
          Monitor your company is performance, projects, and international revenue in one centralized platform.
        </p>
      </div>

      {/* KPI Summary */}
      <div style={styles.kpiGrid}>
        <div style={styles.kpiCard}>
          <h3>🌍 Global Revenue</h3>
          <p style={styles.kpiValue}>$12.8M</p>
          <span style={styles.kpiChange}>▲ 8.4% vs last quarter</span>
        </div>
        <div style={styles.kpiCard}>
          <h3>📦 Active Projects</h3>
          <p style={styles.kpiValue}>47</p>
          <span style={styles.kpiChange}>▲ 12 new this month</span>
        </div>
        <div style={styles.kpiCard}>
          <h3>👥 Employees Worldwide</h3>
          <p style={styles.kpiValue}>2,150</p>
          <span style={styles.kpiChange}>+120 hired Q3</span>
        </div>
        <div style={styles.kpiCard}>
          <h3>💼 Partner Companies</h3>
          <p style={styles.kpiValue}>63</p>
          <span style={styles.kpiChange}>↗ Expanding in Europe</span>
        </div>
      </div>

      {/* Charts Section (visual placeholders) */}
      <div style={styles.charts}>
        <h2>📈 Global Performance Overview</h2>
        <div style={styles.chartGrid}>
          <div style={styles.chartCard}>
            <h3>Revenue by Region</h3>
            <div style={styles.chartPlaceholder}>[Chart Placeholder]</div>
          </div>
          <div style={styles.chartCard}>
            <h3>Quarterly Growth</h3>
            <div style={styles.chartPlaceholder}>[Chart Placeholder]</div>
          </div>
        </div>
      </div>

      {/* Projects Overview */}
      <div style={styles.projects}>
        <h2>Active International Projects</h2>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeader}>
              <th>Project</th>
              <th>Region</th>
              <th>Status</th>
              <th>Deadline</th>
            </tr>
          </thead>
          <tbody>
            <tr style={styles.tableRow}>
              <td>Digital Expansion</td>
              <td>Europe</td>
              <td>In Progress</td>
              <td>Dec 2025</td>
            </tr>
            <tr style={styles.tableRow}>
              <td>Smart Logistics</td>
              <td>Asia</td>
              <td>Completed</td>
              <td>Aug 2025</td>
            </tr>
            <tr style={styles.tableRow}>
              <td>AI-Based Finance</td>
              <td>North America</td>
              <td>In Progress</td>
              <td>Mar 2026</td>
            </tr>
            <tr style={styles.tableRow}>
              <td>Renewable Energy Grid</td>
              <td>Middle East</td>
              <td>Planning</td>
              <td>Jun 2026</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Insights Section */}
      <div style={styles.insights}>
        <h2>Executive Insights</h2>
        <p>
          The global business climate shows a strong rebound in digital and renewable sectors.
          We are focusing on regional diversification and long-term sustainability through
          AI-powered analytics and cross-continent collaboration.
        </p>
      </div>

      {/* Call to Action */}
      <div style={styles.cta}>
        <h2>Need Custom Analytics?</h2>
        <p>
          Get a detailed performance report tailored for your division.
          Contact our analytics team today.
        </p>
        <a href="mailto:analytics@multibiz.com" style={styles.ctaButton}>
          Request Report
        </a>
      </div>
    </section>
  );
};

export default Dashboard;

// ✅ Inline Styles
const styles: { [key: string]: React.CSSProperties } = {
  section: { fontFamily: "Arial, sans-serif", color: "#222", lineHeight: 1.6 },

  header: {
    textAlign: "center",
    background: "linear-gradient(135deg, #003366, #0055aa)",
    color: "white",
    padding: "3rem 1rem",
  },
  title: { fontSize: "2.2rem", marginBottom: "0.8rem" },
  subtitle: { fontSize: "1.1rem", maxWidth: "700px", margin: "0 auto" },

  kpiGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "1.5rem",
    padding: "2.5rem 1rem",
    backgroundColor: "#f9fafb",
  },
  kpiCard: {
    backgroundColor: "white",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "1rem",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    textAlign: "center",
  },
  kpiValue: { fontSize: "1.6rem", fontWeight: "bold", margin: "0.5rem 0" },
  kpiChange: { color: "green", fontSize: "0.9rem" },

  charts: { textAlign: "center", padding: "2.5rem 1rem" },
  chartGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "1.5rem",
    marginTop: "1rem",
  },
  chartCard: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "1.5rem",
    background: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.05)",
  },
  chartPlaceholder: {
    background: "#eef2f7",
    height: "180px",
    marginTop: "0.8rem",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#888",
  },

  projects: { padding: "3rem 1rem", textAlign: "center", backgroundColor: "#f8fafc" },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "1rem",
  },
  tableHeader: {
    backgroundColor: "#003366",
    color: "white",
  },
  tableRow: {
    borderBottom: "1px solid #ccc",
    textAlign: "left",
  },

  insights: { padding: "3rem 1rem", textAlign: "center" },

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
