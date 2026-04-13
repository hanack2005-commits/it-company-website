import React, { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const sendToWhatsApp = () => {
    const phoneNumber = "917306150981"; // 🔥 CHANGE TO YOUR NUMBER

    const text = `Hello, my name is ${name}. My email is ${email}.`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;

    window.open(url, "_blank");
  };

  return (
    <div style={styles.page}>
      <h1>Contact Us</h1>

      <div style={styles.form}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <input
          type="email"
          placeholder="Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <button style={styles.button} onClick={sendToWhatsApp}>
          Send Message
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
    padding: "50px",
    textAlign: "center",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    maxWidth: "400px",
    margin: "auto",
  },

  input: {
    padding: "12px",
  },

  button: {
    padding: "12px",
    backgroundColor: "#ffffffc7",
    border: "none",
    cursor: "pointer",
    borderRadius: "5px",
  },
};

export default Contact;