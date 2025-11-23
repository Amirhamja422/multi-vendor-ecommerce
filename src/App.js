import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer"; // import footer
import Home from "./pages/Home";
function App() {
  return (
    <BrowserRouter>
      {/* HEADER */}
      <div
        style={{
          width: "100%",
          background: "#1e293b",
          padding: "15px 20px",
          color: "white",
          fontSize: "20px",
          fontWeight: "bold",
          boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
        }}
      >
        <Header />
      </div>

      {/* LAYOUT WRAPPER */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          height: "100vh",
          background: "#f1f5f9"
        }}
      >
        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>   
          {/* CONTENT AREA */}
          <div
            style={{
              flex: 1,
              padding: "25px",
              background: "#f8fafc",
              overflowY: "auto"
            }}
          >
            <div
              style={{
                padding: "20px",
                background: "white",
                borderRadius: "10px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
              }}
            >
              <Routes>
                <Route path="/" element={<Home />} />
              </Routes>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
