import React from "react";
import Register_Front from "./pages/Register_Front";
import Login_Front from "./pages/Login_Front";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

export default function AppRouter({ isLoggedIn, userObj }) {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/register"
          element={isLoggedIn ? <Link to="/">Home</Link> : <Register_Front />}
        />
        <Route
          path="/login"
          element={isLoggedIn ? <Link to="/">Home</Link> : <Login_Front />}
        />
      </Routes>
    </BrowserRouter>
  );
}
