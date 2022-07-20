import { React, useState } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Register_Front from "./Register/Register_Front";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/register" element={<Register_Front />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
