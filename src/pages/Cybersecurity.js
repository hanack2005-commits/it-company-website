import React from "react";
import { useNavigate } from "react-router-dom";

function Cybersecurity() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <button style={styles.backBtn} onClick={() => navigate("/services")}>
        ← Back
      </button>

      <h1>Cybersecurity</h1>

      <p style={styles.text}>
        We protect your systems and data from cyber threats and attacks.
      </p>

      <ul style={styles.list}>
        <li>Network Security</li>
        <li>Data Protection</li>
        <li>Ethical Hacking</li>
        <li>Security Audits</li>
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

export default Cybersecurity;