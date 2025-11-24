import React, { useState } from "react";

function SalesReport() {
  const [filter, setFilter] = useState("day"); // default filter

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    // You can fetch sales data based on the selected filter here
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Sales Report</h2>

      {/* Filter Buttons */}
      <div style={styles.filterContainer}>
        <button
          style={filter === "day" ? styles.activeButton : styles.button}
          onClick={() => handleFilterChange("day")}
        >
          Daily
        </button>
        <button
          style={filter === "month" ? styles.activeButton : styles.button}
          onClick={() => handleFilterChange("month")}
        >
          Monthly
        </button>
        <button
          style={filter === "year" ? styles.activeButton : styles.button}
          onClick={() => handleFilterChange("year")}
        >
          Yearly
        </button>
      </div>

      {/* Report Display */}
      <div style={styles.report}>
        <p>
          Showing <strong>{filter}</strong> sales data here.
        </p>
        {/* Replace this with your actual sales data table/chart */}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    background: "#f1f5f9",
    minHeight: "100vh",
  },
  title: {
    fontSize: "24px",
    marginBottom: "20px",
    color: "#1e293b",
  },
  filterContainer: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  button: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#1e293b",
    color: "#f1f5f9",
    fontWeight: "600",
    transition: "all 0.3s",
  },
  activeButton: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    background: "#0ea5e9",
    color: "#fff",
    fontWeight: "600",
    transition: "all 0.3s",
  },
  report: {
    padding: "20px",
    background: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
};

export default SalesReport;
