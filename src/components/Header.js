import React, { useState } from "react";

function Header() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const openLoginModal = () => setIsLoginOpen(true);
  const closeLoginModal = () => setIsLoginOpen(false);

  const openRegisterModal = () => setIsRegisterOpen(true);
  const closeRegisterModal = () => setIsRegisterOpen(false);

  return (
    <>
      <header
        style={{
          width: "100%",
          background: "linear-gradient(90deg, #4f46e5, #9333ea)",
          padding: "15px 30px",
          color: "#fff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
          position: "sticky",
          top: 0,
          zIndex: 999,
        }}
      >
        <h1 style={{ fontSize: "24px", fontWeight: "bold" }}>E-Com Store</h1>
        <nav>
          <ul style={{ display: "flex", listStyle: "none", margin: 0, padding: 0 }}>
            <li
              style={navItemStyle}
              onMouseEnter={(e) => (e.target.style.color = "#ffed4a")}
              onMouseLeave={(e) => (e.target.style.color = "#fff")}
              onClick={openLoginModal}
            >
              Login
            </li>
            <li
              style={navItemStyle}
              onMouseEnter={(e) => (e.target.style.color = "#ffed4a")}
              onMouseLeave={(e) => (e.target.style.color = "#fff")}
              onClick={openRegisterModal}
            >
              Register
            </li>
            <li
              style={navItemStyle}
              onMouseEnter={(e) => (e.target.style.color = "#ffed4a")}
              onMouseLeave={(e) => (e.target.style.color = "#fff")}
            >
              Contact
            </li>
          </ul>
        </nav>
      </header>

      {/* Login Modal */}
      {isLoginOpen && (
        <div style={modalOverlayStyle}>
          <div style={modalStyle}>
            <h2>Login</h2>
            <input type="text" placeholder="Username" style={inputStyle} />
            <input type="password" placeholder="Password" style={inputStyle} />
            <div style={{ marginTop: "15px" }}>
              <button onClick={closeLoginModal} style={buttonStyle}>
                Close
              </button>
              <button style={{ ...buttonStyle, marginLeft: "10px" }}>Login</button>
            </div>
          </div>
        </div>
      )}

      {/* Register Modal */}
      {isRegisterOpen && (
        <div style={modalOverlayStyle}>
          <div style={modalStyle}>
            <h2>Register</h2>
            <input type="text" placeholder="Username" style={inputStyle} />
            <input type="email" placeholder="Email" style={inputStyle} />
            <input type="password" placeholder="Password" style={inputStyle} />
            <div style={{ marginTop: "15px" }}>
              <button onClick={closeRegisterModal} style={buttonStyle}>
                Close
              </button>
              <button style={{ ...buttonStyle, marginLeft: "10px" }}>Register</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const navItemStyle = {
  marginLeft: "25px",
  cursor: "pointer",
  fontWeight: "500",
  transition: "color 0.3s",
};

const modalOverlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: 1000,
};

const modalStyle = {
  backgroundColor: "#fff",
  padding: "30px",
  borderRadius: "10px",
  minWidth: "300px",
  textAlign: "center",
};

const inputStyle = {
  display: "block",
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "5px",
  border: "1px solid #ccc",
};

const buttonStyle = {
  padding: "10px 20px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  backgroundColor: "#4f46e5",
  color: "#fff",
  fontWeight: "bold",
};

export default Header;
