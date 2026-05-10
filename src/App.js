import React, { useState } from "react";
import "./App.css";

function App() {

  const [color, setColor] = useState("lightblue");

  function changeColor() {
    setColor(color === "lightblue" ? "lightpink" : "lightgreen");
  }

  return (
    <div className="card" style={{ backgroundColor: color }}>

      <img
        src="https://randomuser.me/api/portraits/men/1.jpg"
        alt="profile"
      />

      <h2>John Doe</h2>

      <p>Web Developer</p>

      <button onClick={changeColor}>
        Change Color
      </button>

    </div>
  );
}

export default App;