import React from "react";

function Sidebar({ onSelect }) {
  return (
    <aside
      style={{
        width: "250px",
        background: "#1e293b",
        height: "100vh",
        padding: "20px",
        boxShadow: "2px 0 12px rgba(0,0,0,0.2)",
        borderRight: "1px solid #334155",
        transition: "all 0.3s",
      }}
    >
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        
        {/* ALL PRODUCTS */}
        <li
          style={styles.item}
          onClick={() => onSelect("all")}
          onMouseEnter={(e) => (e.target.style.background = "#0ea5e9")}
          onMouseLeave={(e) => (e.target.style.background = "#1e293b")}
        >
          All Products
        </li>

        <li
          style={styles.item}
          onClick={() => onSelect("grocery")}
          onMouseEnter={(e) => (e.target.style.background = "#0ea5e9")}
          onMouseLeave={(e) => (e.target.style.background = "#1e293b")}
        >
          Grocery
        </li>

        <li
          style={styles.item}
          onClick={() => onSelect("pharmacy")}
          onMouseEnter={(e) => (e.target.style.background = "#0ea5e9")}
          onMouseLeave={(e) => (e.target.style.background = "#1e293b")}
        >
          Pharmacy
        </li>

        <li
          style={styles.item}
          onClick={() => onSelect("electronics")}
          onMouseEnter={(e) => (e.target.style.background = "#0ea5e9")}
          onMouseLeave={(e) => (e.target.style.background = "#1e293b")}
        >
          Electronics
        </li>

        
        <li
          style={styles.item}
          onClick={() => onSelect("salesreport")}
          onMouseEnter={(e) => (e.target.style.background = "#0ea5e9")}
          onMouseLeave={(e) => (e.target.style.background = "#1e293b")}
        >
          Sales Report
        </li>


      </ul>
    </aside>
  );
}

const styles = {
  item: {
    padding: "14px 20px",
    marginBottom: "12px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "600",
    color: "#f1f5f9",
    transition: "all 0.3s",
  },
};

export default Sidebar;
