import React from "react";
import Register_Front from "./pages/Register_Front";
import Login_Front from "./pages/Login_Front";
import Home from "./pages/Home";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import useStore from "./store";
import Profile from "./pages/Profile";
function Root() {
  const { isLoggedIn } = useStore();
  return (
    <Routes>
      <Route
        path="/"
        element={isLoggedIn ? <Home /> : <Navigate to="/login" />}
      />
      <Route
        path="/register"
        element={isLoggedIn ? <Navigate to="/" /> : <Register_Front />}
        /*  element={<Register_Front />} */
      />
      <Route
        path="/login"
        element={isLoggedIn ? <Navigate to="/" /> : <Login_Front />}
        /* element={<Login_Front />} */
      />
      <Route
        path="/profile"
        element={isLoggedIn ? <Profile /> : <Navigate to="/" />}
      />
    </Routes>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Root />
    </BrowserRouter>
  );
}
