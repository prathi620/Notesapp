import React from "react";
import NotesApp from "./components/NotesApp.jsx";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <h1 className="text-3xl font-bold mb-5 text-center">Notes App</h1>
      <NotesApp />
    </div>
  );
};

export default App;
