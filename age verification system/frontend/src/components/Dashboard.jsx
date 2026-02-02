import React from "react";
import WebcamComp from "./Webcam";

function Dashboard({ onVerified }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={{ color: "#333" }}>Step 2: Age Verification</h2>
        <p style={{ color: "#666" }}>Please look at the camera. Scanning starts in 3 seconds...</p>
        <WebcamComp onVerified={onVerified} />
      </div>
    </div>
  );
}

const styles = {
  container: { height: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#f0f2f5" },
  card: { background: "white", padding: "30px", borderRadius: "15px", boxShadow: "0 4px 15px rgba(0,0,0,0.1)", textAlign: "center" }
};

export default Dashboard;