import React from "react";

function Projects() {
  return (
    <div style={styles.page}>
      <h1>Our Projects</h1>

      <div style={styles.grid}>
        <div style={styles.card}>E-commerce Website</div>
        <div style={styles.card}>Chat Application</div>
        <div style={styles.card}>School Management System</div>
        <div style={styles.card}>AI Chatbot</div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "50px",
    backgroundColor: "#06172be7",
    color: "white",
    minHeight: "100vh",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginTop: "30px",
  },
  card: {
    backgroundColor: "#607792e7",
    padding: "20px",
    borderRadius: "10px",
  },
};

export default Projects;