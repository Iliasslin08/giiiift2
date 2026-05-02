import React, { useState } from "react";
import image from "./imagae2.jpg";

function App() {
  const [quality, setQuality] = useState("");

  return (
    <div
      style={{
        textAlign: "center",
        padding: "30px",
        fontFamily: "Arial",
        backgroundColor: "#ffe6f0",
        minHeight: "100vh",
      }}
    >
      <h1>small gift for u 💖</h1>

      <select
        value={quality}
        onChange={(e) => setQuality(e.target.value)}
        style={{
          padding: "10px",
          fontSize: "16px",
          borderRadius: "10px",
        }}
      >
        <option value="">Choose quality moon</option>
        <option value="320">320</option>
        <option value="1080">1080 HD</option>
        <option value="4050">4050 HD</option>

      </select>

      {quality === "320" && (
        <div style={{ marginTop: "30px" }}>
          <h2>Mode 320 🌙</h2>
          <img
            src="https://i.redd.it/l55tntp2dok51.jpg"
            alt="girl"
            width="300"
            style={{ borderRadius: "20px" }}
          />
        </div>
      )}

      {quality === "1080" && (
        <div style={{ marginTop: "30px" }}>
          <h2>Mode 1080 HD ✨</h2>
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4wgFUnxOU3vWqpzEW6jjZiJl2uuR0nROynQ&s"
            alt="girl"
            width="300"
            style={{ borderRadius: "20px" }}
          />
          <br /><br />
          
        </div>

      )}
      {quality === "720" && (
        <div style={{ marginTop: "30px" }}>
          <h2>Mode 720p 🌙</h2>
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330"
            alt="girl"
            width="300"
            style={{ borderRadius: "20px" }}
          />
        </div>
      )}
      {quality === "4050" && (
        <div style={{ marginTop: "30px" }}>
          <h2>you are the moon❤</h2>
          <img
            src={image}
            alt="girl"
            width="300"
            style={{ borderRadius: "20px" }}
          />
        </div>
      )}
    </div>
  );
}

export default App;