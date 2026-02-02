import React, { useState } from "react";

function Login({ onLogin }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onLogin(name);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>SocialConnect</h1>
        <p style={{ color: "#666", marginBottom: "20px" }}>AI-Powered Secure Access</p>
        <form onSubmit={handleSubmit}>
          <input 
            style={styles.input} 
            type="text" 
            placeholder="Enter Username" 
            value={name}
            onChange={(e) => setName(e.target.value)} 
            required 
          />
          <input style={styles.input} type="password" placeholder="Password" required />
          <button type="submit" style={styles.button}>Continue to Verify</button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: { height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f0f2f5" },
  card: { background: "white", padding: "40px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", width: "350px", textAlign: "center" },
  title: { color: "#1877f2", fontSize: "2rem", margin: "0" },
  input: { width: "100%", padding: "12px", margin: "10px 0", borderRadius: "6px", border: "1px solid #ddd", boxSizing: "border-box" },
  button: { width: "100%", background: "#1877f2", color: "white", border: "none", padding: "12px", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", marginTop: "10px" }
};

export default Login;