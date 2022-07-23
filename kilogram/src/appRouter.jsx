import React from "react";
import Register_Front from "./pages/Register_Front";
import Login_Front from "./pages/Login_Front";
import Home from "./pages/Home";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useNavigate,
  Navigate,
} from "react-router-dom";

import useStore from "./store";

function Root() {
  /* const navigate = useNavigate();
  const toHome = () => navigate("/"); */
  const { isLoggedIn } = useStore();
  return (
    <Routes>
      <Route exacy path="/" element={<Home />} />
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
