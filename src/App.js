import "./App.css";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import About from "./components/About";
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  const [mode, setMode] = useState("light");

  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#042748";
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
    }
  };

  return (
    <Router>
      <Navbar
        title="ReactPractice"
        about="About"
        mode={mode}
        toggleMode={toggleMode}
      />

      <div className="container my-3">
        <Routes>
          <Route path="/about" element={<About mode={mode} />} />

          <Route
            path="/"
            element={
              <TextForm
                mode={mode}
                enter="Enter your text here"
                enterbutton1="Uppercase"
                enterbutton2="Lowercase"
                enterbutton3="Inverse"
                enterbutton4="Copy Text"
              />
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
