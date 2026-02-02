import React from "react";

function SocialHome({ username, currentPage, setPage }) {
  
  // Logic to switch between pages
  const renderPage = () => {
    switch(currentPage) {
      case "feed":
        return (
          <div style={styles.card}>
            <h2 style={{ color: "#1877f2" }}>📰 News Feed</h2>
            <div style={styles.feedItem}>
              <strong>Update:</strong> AI Model version 2.4 is now live for faster verification.
            </div>
            <div style={styles.feedItem}>
              <strong>Community:</strong> 500+ new verified users joined today!
            </div>
          </div>
        );
      case "profile":
        return (
          <div style={styles.card}>
            <h2 style={{ color: "#764ba2" }}>👤 My Account</h2>
            <div style={{ textAlign: "left", padding: "10px" }}>
              <p><strong>Username:</strong> {username}</p>
              <p><strong>Status:</strong> <span style={{ color: "green" }}>● Verified (18+)</span></p>
              <p><strong>Member Since:</strong> Feb 2026</p>
            </div>
          </div>
        );
      default:
        return (
          <div style={styles.card}>
            <h1 style={{ fontSize: "2.5rem", color: "#333" }}>Hello, {username}!</h1>
            <p style={{ fontSize: "1.1rem", color: "#666" }}>Your age has been successfully verified. Welcome to your secure dashboard.</p>
          </div>
        );
    }
  };

  return (
    <div style={styles.container}>
      {/* 2026 Trend: Soft Glow Gradient Navbar */}
      <nav style={styles.navbar}>
        <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>SocialConnect</div>
        <button onClick={() => window.location.reload()} style={styles.logoutBtn}>Sign Out</button>
      </nav>

      <div style={styles.mainLayout}>
        {/* Colorful Interactive Sidebar */}
        <aside style={styles.sidebar}>
          <div 
            style={{ ...styles.menuLink, color: currentPage === "home" ? "#1877f2" : "#444" }} 
            onClick={() => setPage("home")}
          >🏠 Home</div>
          <div 
            style={{ ...styles.menuLink, color: currentPage === "feed" ? "#1877f2" : "#444" }} 
            onClick={() => setPage("feed")}
          >📰 News Feed</div>
          <div 
            style={{ ...styles.menuLink, color: currentPage === "profile" ? "#1877f2" : "#444" }} 
            onClick={() => setPage("profile")}
          >👤 Profile</div>
        </aside>

        {/* Content Area */}
        <main style={styles.contentArea}>
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

const styles = {
  container: { 
    minHeight: "100vh", 
    background: "#F0EEE9", // 2026 "Cloud Dancer" base color to reduce glare
    fontFamily: "'Inter', sans-serif" 
  },
  navbar: { 
    background: "linear-gradient(135deg, #1877f2 0%, #764ba2 100%)", 
    color: "white", 
    padding: "15px 5%", 
    display: "flex", 
    justifyContent: "space-between", 
    alignItems: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
  },
  mainLayout: { display: "flex", padding: "30px 5%", gap: "30px" },
  sidebar: { 
    width: "220px", 
    background: "white", 
    borderRadius: "16px", 
    padding: "20px", 
    height: "fit-content",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
  },
  menuLink: { 
    padding: "12px 15px", 
    cursor: "pointer", 
    fontWeight: "600", 
    borderRadius: "8px",
    transition: "0.2s ease",
    marginBottom: "8px"
  },
  contentArea: { flex: 1 },
  card: { 
    background: "white", 
    padding: "40px", 
    borderRadius: "20px", 
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    textAlign: "center"
  },
  feedItem: { 
    background: "#f8f9fa", 
    padding: "15px", 
    borderRadius: "10px", 
    marginBottom: "10px", 
    textAlign: "left",
    borderLeft: "4px solid #1877f2"
  },
  logoutBtn: { 
    background: "transparent", 
    color: "white", 
    border: "1px solid white", 
    padding: "6px 15px", 
    borderRadius: "20px", 
    cursor: "pointer" 
  }
};

export default SocialHome;