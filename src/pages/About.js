import React from "react";

function About() {
  return (
    <div style={styles.page}>
      <h1>About Us</h1>

      <p style={styles.text}>
        We are TechNova Solutions, a modern IT company that builds websites,
        mobile apps, and smart digital solutions for businesses.
      </p>

      <p style={styles.text}>
        Our mission is to deliver high-quality and innovative technology
        services that help businesses grow in the digital world.
      </p>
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
  text: {
    maxWidth: "700px",
    margin: "20px auto",
    lineHeight: "1.6",
  },
};

export default About;