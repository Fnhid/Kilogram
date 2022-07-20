import { useState } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Register_Front from "./Register/Register_Front";
import Login_Front from "./Login/Login_Front";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register_Front />} />
        <Route path="/login" element={<Login_Front />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
