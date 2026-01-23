import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    productId: "",
    quantity: "",
    
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
    setSuccess("");
  };

  const validate = () => {
  let tempErrors = {};

  if (formData.productId.trim() === "")
    tempErrors.productId = "Product ID is required";

  if (formData.quantity === "")
    tempErrors.quantity = "Quantity is required";
  else if (Number(formData.quantity) <= 0)
    tempErrors.quantity = "Quantity must be > 0";

  
  return tempErrors;
};


  const handleSubmit = async (e) => {
  e.preventDefault();

  const tempErrors = validate();

  if (Object.keys(tempErrors).length === 0) {
    try {
      // 🔥 API CALL
      const response = await fetch("http://localhost:3000/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      console.log("API Response:", result);

      // ❌ Check if error response
      if (!response.ok) {
        // Display the message from backend
        if (result.message) {
          setErrors({ 
            quantity: result.message 
          });
        } else if (result.error) {
          setErrors({ 
            quantity: result.error 
          });
        } else {
          setErrors({ general: "Failed to place order" });
        }
        return;
      }

      // ✅ Success
      setSuccess("✅ Order Placed Successfully!");
      setErrors({});
      setFormData({ productId: "", quantity: "" });

    } catch (error) {
      console.error("API Error:", error);
      setErrors({ general: "Network error. Please try again." });
    }
  } else {
    setErrors(tempErrors);
  }
};


  return (
    <div style={styles.fullScreenContainer}>
      <div style={styles.formContainer}>
        <h2 style={styles.heading}>Place Your Order</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Product ID */}
<div style={styles.inputGroup}>
  <label>Product ID</label>
  <select
    name="productId"
    value={formData.productId}
    onChange={handleChange}
    style={styles.input(errors.productId)}
  >
    <option value="">Select a Product</option>
    <option value="1">iPhone 15</option>
    <option value="2">Samsung S23</option>
    <option value="3">MacBook Air</option>
  </select>

  {errors.productId && (
    <span style={styles.error}>{errors.productId}</span>
  )}
</div>


          {/* Quantity */}
          <div style={styles.inputGroup}>
            <label>Quantity</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              style={styles.input(errors.quantity)}
            />
            {errors.quantity && <span style={styles.error}>{errors.quantity}</span>}
          </div>


          <button
            type="submit"
            style={styles.button}
            disabled={!formData.productId || !formData.quantity }
          >
            Place Order
          </button>

          {errors.general && <p style={styles.error}>{errors.general}</p>}
          {success && <p style={styles.success}>{success}</p>}
        </form>
      </div>
    </div>
  );
}

// Fullscreen styles
const styles = {
  fullScreenContainer: {
    height: "100vh", // full height
    width: "100vw", // full width
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)", // nice background
    fontFamily: "Arial, sans-serif",
  },
  formContainer: {
    width: "100%",
    maxWidth: "500px", // keep form readable
    padding: "30px",
    borderRadius: "15px",
    backgroundColor: "#f8b2b2",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  },
  heading: {
    textAlign: "center",
    marginBottom: "25px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  inputGroup: {
    marginBottom: "15px",
    display: "flex",
    flexDirection: "column",
  },
  input: (error) => ({
    padding: "12px",
    borderRadius: "8px",
    border: error ? "1px solid red" : "1px solid #ccc",
    fontSize: "16px",
  }),
  textarea: (error) => ({
    padding: "12px",
    borderRadius: "8px",
    border: error ? "1px solid red" : "1px solid #ccc",
    fontSize: "16px",
    resize: "vertical",
  }),
  button: {
    padding: "12px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#007bff",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px",
  },
  error: {
    color: "red",
    fontSize: "13px",
    marginTop: "5px",
  },
  success: {
    color: "green",
    fontSize: "14px",
    marginTop: "15px",
    textAlign: "center",
  },
};

export default App;
