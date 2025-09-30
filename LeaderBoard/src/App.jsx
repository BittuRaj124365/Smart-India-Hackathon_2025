import React from "react";
import Dashboard from "./Components/Dashboard";
import EcoBackground from "./Components/EcoBackground";
function App() {
  return (
    <div className="min-h-screen bg-ecoLight relative overflow-hidden">
      <EcoBackground />
      <Dashboard />
    </div>
  );
}

export default App;
