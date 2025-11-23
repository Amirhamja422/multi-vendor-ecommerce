import React from "react";

function Footer() {
  return (
    <footer
      style={{
        width: "100%",
        background: "#1e293b",
        color: "#fff",
        padding: "20px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 -4px 8px rgba(0,0,0,0.2)",
        marginTop: "auto",
      }}
    >
      <p>&copy; {new Date().getFullYear()} E-Com Store. All Rights Reserved.</p>
      <div>
        <a href="#" style={footerLinkStyle}>Facebook</a>
        <a href="#" style={footerLinkStyle}>Twitter</a>
        <a href="#" style={footerLinkStyle}>Instagram</a>
      </div>
    </footer>
  );
}

const footerLinkStyle = {
  color: "#fff",
  marginLeft: "15px",
  textDecoration: "none",
  transition: "color 0.3s",
  cursor: "pointer",
};

export default Footer;
