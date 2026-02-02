import React, { useState } from "react";
import Login from "./components/Login";
import SocialHome from "./components/SocialHome";
import WebcamCapture from "./components/Webcam";

function App() {
  const [user, setUser] = useState(null); 
  const [isVerified, setIsVerified] = useState(false);
  const [currentPage, setCurrentPage] = useState("home"); // New State for Navigation

  if (!user) return <Login onLogin={(name) => setUser(name)} />;
  
  if (!isVerified) return (
    <WebcamCapture 
      username={user} 
      onVerified={() => setIsVerified(true)} 
    />
  );

  return (
    <SocialHome 
      username={user} 
      currentPage={currentPage} 
      setPage={setCurrentPage} 
    />
  );
}

export default App;