import React from "react";
import Sidebar from "./components/Sidbar";
import LivePreview from "./components/LivePreview";

function App() {
  return (
    <div className="w-full h-screen bg-gray-100 flex">
      <Sidebar />
      <LivePreview />
    </div>
  );
}

export default App;
