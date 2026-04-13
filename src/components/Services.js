import React from "react";

function Services() {
  return (
    <div style={styles.section}>
      <h2 style={styles.title}>Our Services</h2>

      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>💻 Web Development</h3>
          <p>We build modern and responsive websites.</p>
        </div>

        <div style={styles.card}>
          <h3>📱 App Development</h3>
          <p>Android and iOS mobile applications.</p>
        </div>

        <div style={styles.card}>
          <h3>🤖 AI Solutions</h3>
          <p>Smart AI tools and automation systems.</p>
        </div>

        <div style={styles.card}>
          <h3>🔐 Cybersecurity</h3>
          <p>Protect systems and secure data.</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  section: {
    padding: "60px 20px",
    backgroundColor: "#0f172a",
    color: "white",
    textAlign: "center",
  },

  title: {
    fontSize: "32px",
    marginBottom: "40px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },

  card: {
    backgroundColor: "#1e293b",
    padding: "20px",
    borderRadius: "10px",
    transition: "0.3s",
    cursor: "pointer",
  },
};

export default Services;