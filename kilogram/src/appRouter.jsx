import React from "react";
import Register_Front from "./pages/Register_Front";
import Login from "./pages/login";
import { BrowserRouter, Route, Routes } from "react-router-dom";

export default function appRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register_Front />} />
        <Route path="/login" element={<Login_Front />} />
      </Routes>
    </BrowserRouter>
  );
}
