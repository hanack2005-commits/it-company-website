import React from "react";
import { useNavigate } from "react-router-dom";

function AISolutions() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <button style={styles.backBtn} onClick={() => navigate("/services")}>
        ← Back
      </button>

      <h1>AI Solutions</h1>

      <p style={styles.text}>
        We provide smart AI-based systems to automate and improve business processes.
      </p>

      <ul style={styles.list}>
        <li>Chatbots</li>
        <li>Machine Learning Models</li>
        <li>Automation Systems</li>
        <li>Data Analysis</li>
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

export default AISolutions;