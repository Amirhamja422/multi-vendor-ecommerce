import React, { useState, useEffect, useRef } from "react";
import Sidebar from "../components/Sidebar";

function Home() {
  const [category, setCategory] = useState("grocery");
  const [subCategory, setSubCategory] = useState("");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);
  const [reportFilter, setReportFilter] = useState("daily");
  const [salesData, setSalesData] = useState([]);
  const invoiceRef = useRef();

  // --- PRODUCTS ---
  const groceryProducts = [
    { name: "Rice", img: "https://upload.wikimedia.org/wikipedia/commons/6/60/White_rice.jpg", type: "Rice", price: 50 },
    { name: "Oil", img: "https://upload.wikimedia.org/wikipedia/commons/2/25/Vegetable_oil.jpg", type: "Oil", price: 120 },
    { name: "Vegetables", img: "https://upload.wikimedia.org/wikipedia/commons/0/07/Vegetables.jpg", type: "Vegetables", price: 30 },
    { name: "Fruits", img: "https://upload.wikimedia.org/wikipedia/commons/1/15/Red_App.jpg", type: "Fruits", price: 40 },
    { name: "Sugar", img: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Sugar_cane.jpg", type: "Sugar", price: 60 },
    { name: "Salt", img: "https://upload.wikimedia.org/wikipedia/commons/3/3d/Table_salt.jpg", type: "Salt", price: 20 },
    { name: "Flour", img: "https://upload.wikimedia.org/wikipedia/commons/7/73/Wheat_flour.jpg", type: "Flour", price: 45 },
    { name: "Tea", img: "https://upload.wikimedia.org/wikipedia/commons/4/45/Tea_leaves.jpg", type: "Beverage", price: 90 },
    { name: "Coffee", img: "https://upload.wikimedia.org/wikipedia/commons/4/45/Coffee_beans.jpg", type: "Beverage", price: 100 },
    { name: "Butter", img: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Butter.jpg", type: "Dairy", price: 70 },
  ];

  const pharmacyProducts = [
    { name: "Medicine A", img: "https://upload.wikimedia.org/wikipedia/commons/5/5d/Assorted_medications.jpg", type: "Medicine", price: 200 },
    { name: "Medicine B", img: "https://upload.wikimedia.org/wikipedia/commons/0/0e/Pharmacy_medicine.jpg", type: "Medicine", price: 150 },
    { name: "Vitamin C", img: "https://upload.wikimedia.org/wikipedia/commons/4/46/Vitamin_C_tablets.jpg", type: "Tablets", price: 80 },
    { name: "Syrup", img: "https://upload.wikimedia.org/wikipedia/commons/a/a5/Medicine_syrup.jpg", type: "Syrup", price: 120 },
    { name: "Tablet", img: "https://upload.wikimedia.org/wikipedia/commons/1/1c/Tablets.jpg", type: "Tablets", price: 60 },
    { name: "Bandage", img: "https://upload.wikimedia.org/wikipedia/commons/8/87/Bandage_roll.jpg", type: "Medical Supplies", price: 50 },
    { name: "Painkiller", img: "https://upload.wikimedia.org/wikipedia/commons/6/63/Painkillers.jpg", type: "Medicine", price: 100 },
    { name: "Cough Syrup", img: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Cough_syrup.jpg", type: "Syrup", price: 70 },
    { name: "Antibiotic", img: "https://upload.wikimedia.org/wikipedia/commons/2/27/Antibiotics.jpg", type: "Medicine", price: 180 },
    { name: "First Aid Kit", img: "https://upload.wikimedia.org/wikipedia/commons/4/4b/First_aid_kit.jpg", type: "Medical Supplies", price: 250 },
  ];

  const electronicsProducts = [
    { name: "Mobile Phone", img: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Mobile_phone.jpg", type: "Mobile", price: 12000 },
    { name: "Laptop", img: "https://upload.wikimedia.org/wikipedia/commons/3/33/Laptop.jpg", type: "Computer", price: 55000 },
    { name: "Headphone", img: "https://upload.wikimedia.org/wikipedia/commons/6/6e/Headphones_illustration.png", type: "Audio", price: 1500 },
    { name: "Smart Watch", img: "https://upload.wikimedia.org/wikipedia/commons/6/64/Smartwatch.jpg", type: "Wearable", price: 2500 },
    { name: "Bluetooth Speaker", img: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Bluetooth_speaker.jpg", type: "Audio", price: 1800 },
    { name: "LED TV", img: "https://upload.wikimedia.org/wikipedia/commons/4/4c/LED_TV_example.jpg", type: "TV", price: 35000 },
  ];

  const products =
    category === "grocery"
      ? groceryProducts
      : category === "pharmacy"
      ? pharmacyProducts
      : category === "electronics"
      ? electronicsProducts
      : [...groceryProducts, ...pharmacyProducts, ...electronicsProducts];

  const filteredProducts = subCategory === "" ? products : products.filter((p) => p.type === subCategory);

  // --- CART FUNCTIONS ---
  const addToCart = (item) => {
    const existing = cart.find((c) => c.name === item.name);
    if (existing) {
      setCart(cart.map((c) => (c.name === item.name ? { ...c, quantity: c.quantity + 1 } : c)));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    setShowCart(true); // Show cart when item added
  };

  const removeFromCart = (name) => setCart(cart.filter((c) => c.name !== name));
  const increment = (name) =>
    setCart(cart.map((c) => (c.name === name ? { ...c, quantity: c.quantity + 1 } : c)));
  const decrement = (name) =>
    setCart(cart.map((c) => (c.name === name ? { ...c, quantity: c.quantity - 1 } : c)).filter((c) => c.quantity > 0));

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // --- SALES REPORT ---
  const allSales = [
    { date: "2025-11-24", category: "grocery", amount: 500 },
    { date: "2025-11-24", category: "pharmacy", amount: 300 },
    { date: "2025-11-01", category: "electronics", amount: 1200 },
    { date: "2025-10-15", category: "grocery", amount: 700 },
  ];

  useEffect(() => {
    const today = new Date();
    let filtered = [];
    if (reportFilter === "daily") filtered = allSales.filter((s) => s.date === today.toISOString().slice(0, 10));
    else if (reportFilter === "monthly") filtered = allSales.filter((s) => s.date.slice(0, 7) === today.toISOString().slice(0, 7));
    else if (reportFilter === "yearly") filtered = allSales.filter((s) => s.date.slice(0, 4) === today.getFullYear().toString());
    setSalesData(filtered);
  }, [reportFilter]);

  const confirmOrder = () => {
    if (cart.length === 0) return alert("Cart is empty!");
    setShowInvoice(true);
  };

  const printInvoice = () => {
    const printContent = invoiceRef.current.innerHTML;
    const originalContent = document.body.innerHTML;
    document.body.innerHTML = printContent;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload();
  };

  return (
    <div style={{ display: "flex", fontFamily: "sans-serif", position: "relative" }}>
      {/* Sidebar */}
      <Sidebar onSelect={(cat) => { setCategory(cat); setSubCategory(""); }} />

      {/* Main Content */}
      <div style={{ padding: "20px", width: showCart ? "calc(100% - 380px)" : "100%" }}>
        <h2 style={{ marginBottom: "15px", color: "#1e293b" }}>
          {category === "grocery" ? "Grocery Products" : category === "pharmacy" ? "Pharmacy Products" : category === "electronics" ? "Electronics Products" : "All Products"}
        </h2>

        {/* Sub Category Buttons */}
        {category !== "salesreport" && (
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
                }}
              >
                {type === "" ? "All" : type}
              </button>
            ))}
          </div>
        )}

        {/* Product Grid */}
        {category !== "salesreport" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "20px" }}>
            {filteredProducts.map((item, index) => (
              <div key={index} style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "12px", textAlign: "center", boxShadow: "0 4px 6px rgba(0,0,0,0.1)" }}>
                <img src={item.img} alt={item.name} style={{ width: "100%", height: "100px", objectFit: "contain", marginBottom: "10px" }} />
                <p style={{ fontWeight: "bold", margin: "5px 0" }}>{item.name}</p>
                <p style={{ color: "#4f46e5", fontWeight: "bold" }}>৳ {item.price}</p>
                <button onClick={() => addToCart(item)} style={{ marginTop: "10px", padding: "8px 12px", background: "#4f46e5", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}>Add to Cart</button>
              </div>
            ))}
          </div>
        )}

        {/* Sales Report */}
        {category === "salesreport" && (
          <div style={{ marginTop: "30px" }}>
            <h2 style={{ color: "#1e293b" }}>Sales Report</h2>
            <div style={{ marginBottom: "15px" }}>
              {["daily", "monthly", "yearly"].map((f) => (
                <button key={f} onClick={() => setReportFilter(f)} style={{ marginRight: "10px", padding: "8px 12px", borderRadius: "6px", border: "none", cursor: "pointer", background: reportFilter === f ? "#4f46e5" : "#e0e7ff", color: reportFilter === f ? "#fff" : "#1e293b" }}>{f.charAt(0).toUpperCase() + f.slice(1)}</button>
              ))}
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ background: "#f3f4f6" }}>
                  <th style={{ padding: "8px", border: "1px solid #ddd" }}>Date</th>
                  <th style={{ padding: "8px", border: "1px solid #ddd" }}>Category</th>
                  <th style={{ padding: "8px", border: "1px solid #ddd" }}>Amount</th>
                </tr>
              </thead>
              <tbody>
                {salesData.length === 0 ? (
                  <tr>
                    <td colSpan={3} style={{ padding: "10px", textAlign: "center" }}>No sales data</td>
                  </tr>
                ) : (
                  salesData.map((sale, idx) => (
                    <tr key={idx}>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>{sale.date}</td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>{sale.category}</td>
                      <td style={{ padding: "8px", border: "1px solid #ddd" }}>৳ {sale.amount}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Invoice Modal */}
        {showInvoice && (
          <div style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 2000 }}>
            <div style={{ background: "#fff", padding: "20px", borderRadius: "12px", width: "400px" }} ref={invoiceRef}>
              <h2>Invoice</h2>
              <hr />
              {cart.map((item, idx) => (
                <div key={idx} style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{item.name} x {item.quantity}</span>
                  <span>৳ {item.price * item.quantity}</span>
                </div>
              ))}
              <hr />
              <p style={{ fontWeight: "bold" }}>Total: ৳ {totalPrice}</p>
              <div style={{ marginTop: "15px", display: "flex", justifyContent: "space-between" }}>
                <button onClick={() => setShowInvoice(false)}>Close</button>
                <button onClick={printInvoice} style={{ background: "#4f46e5", color: "#fff", border: "none", padding: "5px 12px", borderRadius: "6px" }}>Print</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Cart Panel */}
      {showCart && (
        <div
          style={{
            position: "fixed",
            top: "100px",
            right: "20px",
            width: "350px",
            height: "73vh",
            background: "#4f46e5",
            borderRadius: "16px",
            padding: "20px",
            color: "#fff",
            boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            zIndex: 1000,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
              <h3 style={{ fontWeight: "700", fontSize: "18px" }}>🛒 Cart ({cart.length})</h3>
              <div>
                <button
                  onClick={() => setCart([])}
                  style={{ marginRight: "5px", background: "#ef4444", border: "none", borderRadius: "6px", padding: "4px 8px", color: "#fff", cursor: "pointer", fontWeight: "600" }}
                >
                  Reset
                </button>
                <button
                  onClick={() => setShowCart(false)}
                  style={{ background: "#6b7280", border: "none", borderRadius: "6px", padding: "4px 8px", color: "#fff", cursor: "pointer", fontWeight: "600" }}
                >
                  Close
                </button>
              </div>
            </div>

            <div style={{ maxHeight: "60vh", overflowY: "auto", marginBottom: "15px" }}>
              {cart.map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                    padding: "10px",
                    borderRadius: "12px",
                    background: "#f9fafb",
                    color: "#000",
                  }}
                >
                  <div>
                    <p style={{ margin: 0, fontWeight: "600" }}>{item.name}</p>
                    <p style={{ margin: 0, fontSize: "14px", color: "#4b5563" }}>৳ {item.price} x {item.quantity}</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <button onClick={() => increment(item.name)} style={{ width: "28px", height: "28px", borderRadius: "6px", border: "none", background: "#4f46e5", color: "#fff", cursor: "pointer", fontWeight: "700" }}>+</button>
                    <button onClick={() => decrement(item.name)} style={{ width: "28px", height: "28px", borderRadius: "6px", border: "none", background: "#ef4444", color: "#fff", cursor: "pointer", fontWeight: "700" }}>-</button>
                    <button onClick={() => removeFromCart(item.name)} style={{ width: "28px", height: "28px", borderRadius: "6px", border: "none", background: "#6b7280", color: "#fff", cursor: "pointer", fontWeight: "700" }}>×</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p style={{ fontWeight: "700", fontSize: "16px", marginBottom: "15px" }}>Total: ৳ {totalPrice}</p>
            <button onClick={confirmOrder} style={{ width: "100%", padding: "10px", background: "#fff", color: "#4f46e5", fontWeight: "600", border: "none", borderRadius: "10px", cursor: "pointer" }}>Confirm Order</button>
          </div>
        </div>
      )}

      {/* Floating Cart Icon */}
      <div
        onClick={() => setShowCart(true)}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          background: "#4f46e5",
          color: "#fff",
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          cursor: "pointer",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          zIndex: 1500,
          fontWeight: "700",
          fontSize: "18px",
        }}
      >
        🛒
        {cart.length > 0 && (
          <span
            style={{
              position: "absolute",
              top: "-5px",
              right: "-5px",
              background: "#ef4444",
              color: "#fff",
              width: "20px",
              height: "20px",
              borderRadius: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "12px",
              fontWeight: "700",
            }}
          >
            {cart.length}
          </span>
        )}
      </div>
    </div>
  );
}

export default Home;
