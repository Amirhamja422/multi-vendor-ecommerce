import React from "react";

function ProductView({ selectedProduct }) {
  const products = {
    rice: "Rice 5kg",
    oil: "Soybean Oil 1L",
    sugar: "Sugar 1kg",
    medicine: "General Medicines",
    vitamin: "Vitamin C Tablets",
  };

  return (
    <div style={{ padding: "20px", fontSize: "20px" }}>
      {selectedProduct ? (
        <h2>Showing Products: {products[selectedProduct]}</h2>
      ) : (
        <h2>Please select a product</h2>
      )}
    </div>
  );
}

export default ProductView;
