import React, { useState } from "react";
import image1 from "./WhatsApp Image 2026-05-05 at 23.29.12.jpeg";
import image2 from "./WhatsApp Image 2026-05-07 at 22.11.42.jpeg";


function App() {
  const [yesSize, setYesSize] = useState(20);
  const [showSad, setShowSad] = useState(false);
  const [accepted, setAccepted] = useState(false);

  const handleNo = () => {
    setYesSize((prev) => prev + 10);
    setShowSad(true);
  };

  const handleYes = () => {
    setAccepted(true);
  };

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #ffe0ec 0%, #ffcce0 100%)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        fontFamily: "Arial",
        textAlign: "center",
        padding: "20px",
      }}
    >
      {!accepted ? (
        <>
          <h1 style={{ color: "#ff4d88", marginBottom: "20px" }}>
            Do You Want To Be Mine? 💖
          </h1>

          <img
            src={
              showSad
                ? "https://media.tenor.com/pz6P4Q7KJ1AAAAAi/mochi-peachcat.gif"
                : "https://media.tenor.com/LrSL7XDKVbgAAAAi/cute-animal.gif"
            }
            alt="mood"
            width="220"
            style={{
              marginBottom: "30px",
              borderRadius: "25px",
            }}
          />

          <div>
            <button
              onClick={handleYes}
              style={{
                fontSize: `${yesSize}px`,
                padding: "12px 28px",
                margin: "10px",
                backgroundColor: "#ff4d88",
                color: "white",
                border: "none",
                borderRadius: "15px",
                cursor: "pointer",
                transition: "0.3s",
              }}
            >
              YES 💕
            </button>

            <button
              onClick={handleNo}
              style={{
                fontSize: "20px",
                padding: "12px 28px",
                margin: "10px",
                backgroundColor: "#999",
                color: "white",
                border: "none",
                borderRadius: "15px",
                cursor: "pointer",
              }}
            >
              NO 💔
            </button>
          </div>
        </>
      ) : (
        <>
          <h1 style={{ color: "#ff007f", marginBottom: "20px" }}>
            YEEESSSS 💖✨
          </h1>

          <img
            src="https://media.tenor.com/s--312__jnoAAAAi/kiss-cute.gif"
            alt="happy"
            width="230"
            style={{
              borderRadius: "20px",
              marginBottom: "20px",
            }}
          />

          <h2 style={{ color: "#ff4d88" }}>
            Now We Are Together 💞
          </h2>

          <div
            style={{
              display: "flex",
              gap: "20px",
              marginTop: "30px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <img
              src={image1}
              alt="photo1"
              width="300"
              style={{
                borderRadius: "20px",
              }}
            />

            <img
              src={image2}
              alt="photo2"
              width="300"
              style={{
                borderRadius: "20px",
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}

export default App;