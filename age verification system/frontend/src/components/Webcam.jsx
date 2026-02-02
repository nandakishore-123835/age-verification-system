import React, { useRef, useCallback } from "react";
import Webcam from "react-webcam";
import axios from "axios";

function WebcamCapture({ username, onVerified }) {
  const webcamRef = useRef(null);

  const captureAndVerify = useCallback(async () => {
    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) return alert("Please allow camera access");

    // Convert base64 to Blob for Multer on backend
    const fetchRes = await fetch(imageSrc);
    const blob = await fetchRes.blob();
    const formData = new FormData();
    formData.append("image", blob, "verify.jpg");
    formData.append("username", username);

    try {
      const response = await axios.post("http://localhost:5000/api/age/verify", formData);
      if (response.data.result === "Access Granted") {
        onVerified(); // Moves to SocialHome
      } else {
        alert(`Access Denied. Predicted Age: ${response.data.age}`);
      }
    } catch (error) {
      console.error("Backend error:", error);
      alert("Verification failed. Check backend console.");
    }
  }, [webcamRef, username, onVerified]);

  return (
    <div style={{ textAlign: "center", padding: "20px", background: "white", borderRadius: "10px" }}>
      <h2>Age Verification for {username}</h2>
      <Webcam ref={webcamRef} screenshotFormat="image/jpeg" style={{ borderRadius: "10px", width: "400px" }} />
      <button onClick={captureAndVerify} style={buttonStyle}>Verify Now</button>
    </div>
  );
}

const buttonStyle = { marginTop: "15px", padding: "10px 20px", background: "#1877f2", color: "white", border: "none", cursor: "pointer", borderRadius: "5px" };
export default WebcamCapture;