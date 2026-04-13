import React from "react";

function Footer() {
  return (
    <div style={styles.footer}>
      <h2 style={styles.logo}>TechNova</h2>

      <p style={styles.text}>
        © 2026 TechNova Solutions. All rights reserved.
      </p>

      <div style={styles.links}>
        <span>Home</span>
        <span>Services</span>
        <span>About</span>
        <span>Contact</span>
      </div>
    </div>
  );
}

const styles = {
  footer: {
    backgroundColor: "#707e9c",   // YOUR COLOR
    color: "white",
    textAlign: "center",
    padding: "20px",
    marginTop: "20px",            // NOT TOO LOW
  },

  logo: {
    marginBottom: "5px",
  },

  text: {
    fontSize: "14px",
  },

  links: {
    marginTop: "10px",
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    cursor: "pointer",
  },
};

export default Footer;