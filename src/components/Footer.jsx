import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2026 FakeStore. All rights reserved.</p>
    </footer>
  );
}

const styles = {
  footer: {
    textAlign: "center",
    padding: "20px",
    background: "#1a1a2e",
    color: "#fff",
  },
};

export default Footer;

