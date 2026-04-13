import React from "react";
import { useNavigate } from "react-router-dom";

function WebDevelopment() {
  const navigate = useNavigate();

  return (
    <div style={styles.page}>
      <button onClick={() => navigate("/services")}>← Back</button>

      <h1>Web Development</h1>

      <p>
        We build modern, fast, and responsive websites for businesses.
      </p>
    </div>
  );
}

const styles = {
  page: {
    backgroundColor: "#06172be7",
    minHeight: "80vh",   // FIXED
    color: "white",
    padding: "50px",
  },
};

export default WebDevelopment;