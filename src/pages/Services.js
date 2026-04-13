import React from "react";
import { useNavigate } from "react-router-dom";

function Services() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Our Services</h1>

      <div style={styles.grid}>
        <div
          style={styles.card}
          onClick={() => navigate("/web-development")}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-10px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0px)")}
        >
          <h3>💻 Web Development</h3>
          <p>Modern websites for your business</p>
        </div>

        <div
          style={styles.card}
          onClick={() => navigate("/app-development")}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-10px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0px)")}
        >
          <h3>📱 App Development</h3>
          <p>Mobile apps for Android & iOS</p>
        </div>

        <div
          style={styles.card}
          onClick={() => navigate("/ai-solutions")}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-10px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0px)")}
        >
          <h3>🤖 AI Solutions</h3>
          <p>Smart automation systems</p>
        </div>

        <div
          style={styles.card}
          onClick={() => navigate("/cybersecurity")}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-10px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0px)")}
        >
          <h3>🔐 Cybersecurity</h3>
          <p>Secure your data & systems</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#06172be7",
    minHeight: "80vh",
    color: "white",
    padding: "40px 20px",
    textAlign: "center",
  },

  title: {
    fontSize: "38px",
    marginBottom: "40px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "25px",
    maxWidth: "1100px",
    margin: "auto",
  },

  card: {
    backgroundColor: "#707a91",
    padding: "30px",
    borderRadius: "15px",
    border: "1px solid #ffffff20",
    cursor: "pointer",
    transition: "0.3s",
  },
};

export default Services;