import React from "react";
import { Link } from "react-router-dom";

function HeroSection() {
  return (
    <section style={styles.hero}>
      <div style={styles.overlay}>
        <h1 style={styles.heading}>Welcome to FakeStore</h1>
        <p style={styles.text}>Shop the best products at unbeatable prices!</p>
        <Link to="/products" style={styles.button}>Shop Now</Link>
      </div>
    </section>
  );
}

const styles = {
  hero: {
    width: "100%",
    height: "85vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1920&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    width: "100%",
    height: "100%",
    background: "rgba(0, 0, 0, 0.5)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "20px",
  },
  heading: { color: "#fff", fontSize: "2.5rem" },
  text: { color: "#eee", marginTop: "10px" },
  button: {
    display: "inline-block",
    marginTop: "20px",
    padding: "10px 25px",
    background: "#1a1a2e",
    color: "#fff",
    borderRadius: "5px",
    textDecoration: "none",
  },
};

export default HeroSection;