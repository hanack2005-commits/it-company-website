import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <h1 style={styles.title}>We Build Digital Solutions</h1>

        <p style={styles.subtitle}>
          Modern IT Company Website using React
        </p>

        <button
          style={styles.button}
          onClick={() => navigate("/services")}
          onMouseEnter={(e) => {
            e.target.style.transform = "scale(1.1)";
            e.target.style.boxShadow = "0 0 15px #ffffff";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "scale(1)";
            e.target.style.boxShadow = "none";
          }}
        >
          Get Started 🚀
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#06172be7",
    minHeight: "80vh",
    color: "white",
  },

  hero: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    height: "60vh",
    textAlign: "center",
  },

  title: {
    fontSize: "44px",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "18px",
    color: "#cbd5f5",
  },

  button: {
    marginTop: "25px",
    padding: "12px 25px",
    backgroundColor: "#ffffffc7",
    border: "none",
    cursor: "pointer",
    borderRadius: "8px",
    transition: "0.3s",
    fontSize: "16px",
  },
};

export default Home;