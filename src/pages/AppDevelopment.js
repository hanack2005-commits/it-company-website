import React from "react";
import { useNavigate } from "react-router-dom";

function AppDevelopment() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <button style={styles.backBtn} onClick={() => navigate("/services")}>
        ← Back
      </button>

      <h1>App Development</h1>

      <p style={styles.text}>
        We create mobile apps for Android and iOS with great performance.
      </p>

      <ul style={styles.list}>
        <li>Android Apps</li>
        <li>iOS Apps</li>
        <li>Cross-platform Apps</li>
        <li>App UI/UX Design</li>
      </ul>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#06172be7",
    minHeight: "100vh",
    color: "white",
    padding: "50px",
  },
  backBtn: {
    marginBottom: "20px",
    padding: "8px 15px",
    cursor: "pointer",
  },
  text: {
    marginTop: "20px",
  },
  list: {
    marginTop: "20px",
  },
};

export default AppDevelopment;