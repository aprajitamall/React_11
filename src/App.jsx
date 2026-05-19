import React from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  
  return (
    <div
      style={{
        backgroundColor: "lightgreen",
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h1 style={{ color: "darkgreen" }}>
        My Favourite Nature Gallery
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginTop: "30px",

        }}
      >
        
        <div
          style={{
            backgroundColor: "white",
            border: "2px solid green",
            borderRadius: "10px",
            padding: "10px",
            width: "220px",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
            alt="Mountain View"
            style={{
              width: "100%",
              height: "150px",
              borderRadius: "10px",
            }}
          />
          <h2 style={{ color: "green" }}>Mountain View</h2>
        </div>

        
        <div
          style={{
            backgroundColor: "white",
            border: "2px solid green",
            borderRadius: "10px",
            padding: "10px",
            width: "220px",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
            alt="Green Forest"
            style={{
              width: "100%",
              height: "150px",
              borderRadius: "10px",
            }}
          />
          <h2 style={{ color: "green" }}>Green Forest</h2>
        </div>

      
        <div
          style={{
            backgroundColor: "white",
            border: "2px solid green",
            borderRadius: "10px",
            padding: "10px",
            width: "220px",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-1439066615861-d1af74d74000"
            alt="Waterfall"
            style={{
              width: "100%",
              height: "150px",
              borderRadius: "10px",
            }}
          />
          <h2 style={{ color: "green" }}>Waterfall</h2>
        </div>
      </div>
    </div>
  
 
  );
}

export default App
