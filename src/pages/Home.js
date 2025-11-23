import React, { useState } from "react";
import Sidebar from "../components/Sidebar";

function Home() {
  const [category, setCategory] = useState("grocery");
  const [subCategory, setSubCategory] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

const groceryProducts = [
  { name: "Rice", img: "https://upload.wikimedia.org/wikipedia/commons/6/60/White_rice.jpg", type: "Rice", price: 50 },
  { name: "Oil", img: "https://upload.wikimedia.org/wikipedia/commons/2/25/Vegetable_oil.jpg", type: "Oil", price: 120 },
  { name: "Vegetables", img: "https://upload.wikimedia.org/wikipedia/commons/0/07/Vegetables.jpg", type: "Vegetables", price: 30 },
  { name: "Fruits", img: "https://upload.wikimedia.org/wikipedia/commons/1/15/Red_App.jpg", type: "Fruits", price: 40 },
  { name: "Sugar", img: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Sugar_cane.jpg", type: "Sugar", price: 60 },
  { name: "Salt", img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Table_salt.jpg", type: "Salt", price: 20 },
  // Add more items similarly
  { name: "Flour", img: "https://upload.wikimedia.org/wikipedia/commons/7/73/Wheat_flour.jpg", type: "Flour", price: 45 },
  { name: "Tea", img: "https://upload.wikimedia.org/wikipedia/commons/4/45/Tea_leaves.jpg", type: "Beverage", price: 90 },
  { name: "Coffee", img: "https://upload.wikimedia.org/wikipedia/commons/4/45/Coffee_beans.jpg", type: "Beverage", price: 100 },
  { name: "Butter", img: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Butter.jpg", type: "Dairy", price: 70 },
  // ... continue till you reach 100
];


const pharmacyProducts = [
  { name: "Medicine A", img: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Assorted_medications.jpg", type: "Medicine", price: 200 },
  { name: "Medicine B", img: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Pharmacy_medicine.jpg", type: "Medicine", price: 150 },
  { name: "Vitamin C", img: "https://upload.wikimedia.org/wikipedia/commons/4/46/Vitamin_C_tablets.jpg", type: "Tablets", price: 80 },
  { name: "Syrup", img: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Medicine_syrup.jpg", type: "Syrup", price: 120 },
  { name: "Tablet", img: "https://upload.wikimedia.org/wikipedia/commons/1/1c/Tablets.jpg", type: "Tablets", price: 60 },
  { name: "Bandage", img: "https://upload.wikimedia.org/wikipedia/commons/8/87/Bandage_roll.jpg", type: "Medical Supplies", price: 50 },
  // Add more items
  { name: "Painkiller", img: "https://upload.wikimedia.org/wikipedia/commons/6/63/Painkillers.jpg", type: "Medicine", price: 100 },
  { name: "Cough Syrup", img: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Cough_syrup.jpg", type: "Syrup", price: 70 },
  { name: "Antibiotic", img: "https://upload.wikimedia.org/wikipedia/commons/2/27/Antibiotics.jpg", type: "Medicine", price: 180 },
  { name: "First Aid Kit", img: "https://upload.wikimedia.org/wikipedia/commons/4/4b/First_aid_kit.jpg", type: "Medical Supplies", price: 250 },
  // ... continue till 100
];

  const products = category === "grocery" ? groceryProducts : pharmacyProducts;
  const filteredProducts =
    subCategory === "" ? products : products.filter((p) => p.type === subCategory);

  const addToCart = (item) => {
    const existing = cart.find((c) => c.name === item.name);
    if (existing) {
      setCart(
        cart.map((c) => (c.name === item.name ? { ...c, quantity: c.quantity + 1 } : c))
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    setIsCartOpen(true);
  };

  const removeFromCart = (name) => setCart(cart.filter((c) => c.name !== name));
  const increment = (name) =>
    setCart(cart.map((c) => (c.name === name ? { ...c, quantity: c.quantity + 1 } : c)));
  const decrement = (name) =>
    setCart(cart.map((c) => (c.name === name ? { ...c, quantity: c.quantity - 1 } : c)).filter((c) => c.quantity > 0));

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ display: "flex", position: "relative", fontFamily: "sans-serif" }}>
      <Sidebar
        onSelect={(cat) => {
          setCategory(cat);
          setSubCategory("");
        }}
      />

      <div style={{ padding: "20px", width: "100%" }}>
        <h2 style={{ marginBottom: "15px", color: "#1e293b" }}>
          {category === "grocery" ? "Grocery Products" : "Pharmacy Products"}
        </h2>

        {/* Sub Category Buttons */}
        <div style={{ marginBottom: "20px" }}>
          {["", ...new Set(products.map((p) => p.type))].map((type, idx) => (
            <button
              key={idx}
              onClick={() => setSubCategory(type)}
              style={{
                padding: "8px 15px",
                marginRight: "10px",
                marginBottom: "10px",
                borderRadius: "6px",
                border: "none",
                cursor: "pointer",
                fontWeight: subCategory === type ? "700" : "500",
                background: subCategory === type ? "#4f46e5" : "#e0e7ff",
                color: subCategory === type ? "#fff" : "#1e293b",
                transition: "0.3s",
              }}
            >
              {type === "" ? "All" : type}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
            gap: "20px",
          }}
        >
          {filteredProducts.map((item, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "12px",
                textAlign: "center",
                boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                transition: "transform 0.3s, box-shadow 0.3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 8px 15px rgba(0,0,0,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
              }}
            >
              <img
                src={item.img}
                alt={item.name}
                style={{ width: "100%", height: "100px", objectFit: "contain", marginBottom: "10px" }}
              />
              <p style={{ fontWeight: "bold", margin: "5px 0" }}>{item.name}</p>
              <p style={{ color: "#4f46e5", fontWeight: "bold" }}>৳ {item.price}</p>
              <button
                onClick={() => addToCart(item)}
                style={{
                  marginTop: "10px",
                  padding: "8px 12px",
                  background: "#4f46e5",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  transition: "background 0.3s",
                }}
                onMouseEnter={(e) => (e.target.style.background = "#4338ca")}
                onMouseLeave={(e) => (e.target.style.background = "#4f46e5")}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Cart Drawer */}
        <div
          style={{
            position: "fixed",
            top: 0,
            right: isCartOpen ? 0 : "-360px",
            width: "360px",
            height: "100vh",
            background: "#f1f5f9",
            boxShadow: "-2px 0 12px rgba(0,0,0,0.2)",
            padding: "20px",
            transition: "0.3s",
            overflowY: "auto",
            zIndex: 9999,
            borderLeft: "1px solid #cbd5e1",
          }}
        >
          <h3 style={{ display: "flex", justifyContent: "space-between", color: "#1e293b" }}>
            Cart ({cart.length})
            <button
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontSize: "20px",
                fontWeight: "bold",
              }}
              onClick={() => setIsCartOpen(false)}
            >
              ✖
            </button>
          </h3>

          {cart.length === 0 ? (
            <p style={{ marginTop: "20px" }}>Your cart is empty</p>
          ) : (
            <div>
              {cart.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 0",
                    borderBottom: "1px solid #ddd",
                  }}
                >
                  <div>
                    <p style={{ margin: 0, fontWeight: "500" }}>{item.name}</p>
                    <p style={{ margin: "3px 0", color: "#4f46e5" }}>৳ {item.price}</p>
                    <div style={{ display: "flex", alignItems: "center", marginTop: "5px" }}>
                      <button onClick={() => decrement(item.name)} style={cartBtnStyle}>-</button>
                      <span style={{ margin: "0 8px" }}>{item.quantity}</span>
                      <button onClick={() => increment(item.name)} style={cartBtnStyle}>+</button>
                    </div>
                  </div>
                  <button
                    style={{ color: "red", border: "none", background: "transparent", cursor: "pointer" }}
                    onClick={() => removeFromCart(item.name)}
                  >
                    Remove
                  </button>
                </div>
              ))}
              <h4 style={{ marginTop: "20px", color: "#1e293b" }}>Total: ৳ {totalPrice}</h4>
            </div>
          )}
        </div>

        {/* Open Cart Button */}
        <button
          onClick={() => setIsCartOpen(true)}
          style={{
            position: "fixed",
            right: "20px",
            bottom: "20px",
            padding: "12px 20px",
            background: "#4f46e5",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            zIndex: 10000,
            transition: "transform 0.2s",
          }}
          onMouseEnter={(e) => (e.target.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
        >
          Open Cart ({cart.length})
        </button>
      </div>
    </div>
  );
}

const cartBtnStyle = {
  padding: "2px 8px",
  border: "1px solid #4f46e5",
  borderRadius: "4px",
  background: "#fff",
  color: "#4f46e5",
  cursor: "pointer",
  transition: "all 0.2s",
};

export default Home;
