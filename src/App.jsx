import { useState } from "react";

export default function App() {
  const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Phone", price: 20000 },
    { id: 3, name: "Headphones", price: 2000 },
    { id: 4, name: "Keyboard", price: 1500 }
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQty = (id, value) => {
    if (value < 1) return;

    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: value } : item
      )
    );
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);

  return (
    <div style={styles.container}>
      <h2>Shopping Cart 🛒</h2>

      <div style={styles.badge}>Items: {totalItems}</div>

      <h3>Products</h3>
      <div style={styles.grid}>
        {products.map((p) => (
          <div key={p.id} style={styles.card}>
            <p>{p.name}</p>
            <p>₹{p.price}</p>
            <button onClick={() => addToCart(p)} style={styles.btn}>
              Add
            </button>
          </div>
        ))}
      </div>

      <h3>Cart</h3>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} style={styles.cartItem}>
            <span>{item.name}</span>

            <input
              type="number"
              value={item.qty}
              onChange={(e) => updateQty(item.id, +e.target.value)}
              style={styles.input}
            />

            <span>₹{item.price * item.qty}</span>

            <button
              onClick={() => removeFromCart(item.id)}
              style={styles.remove}
            >
              X
            </button>
          </div>
        ))
      )}

      <h3>Total: ₹{totalPrice}</h3>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "auto",
    fontFamily: "Arial",
    padding: "20px"
  },
  badge: {
    background: "black",
    color: "white",
    padding: "5px 10px",
    display: "inline-block",
    borderRadius: "10px",
    marginBottom: "10px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "10px"
  },
  card: {
    border: "1px solid #ddd",
    padding: "10px",
    borderRadius: "10px",
    textAlign: "center"
  },
  btn: {
    padding: "5px 10px",
    cursor: "pointer"
  },
  cartItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "10px",
    borderBottom: "1px solid #eee",
    paddingBottom: "5px"
  },
  input: {
    width: "50px"
  },
  remove: {
    background: "red",
    color: "white",
    border: "none",
    padding: "5px",
    cursor: "pointer"
  }
};
