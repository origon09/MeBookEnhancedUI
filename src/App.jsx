import React, { useState } from "react"; // <-- Add this import
import "./App.css";

function App() {
  const [backendMessage, setBackendMessage] = useState("");

  const handleButtonClick = () => {
    fetch("http://localhost:8080/mebook/profiles")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        setBackendMessage(data.message);
      })
      .catch(() => setBackendMessage("Error connecting to backend"));
  };

  return (
    <>
      {/* ...existing code... */}
      <div>
        <button onClick={handleButtonClick}>Fetch Backend Message</button>
        <h2>Backend says: {backendMessage}</h2>
      </div>
      {/* ...existing code... */}
    </>
  );
}
export default App;
