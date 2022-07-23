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
} from "react-router-dom";

function Root() {
  const navigate = useNavigate();
  const toHome = () => navigate("/");
  return (
    <Routes>
      <Route exacy path="/" element={<Home />} />
      <Route
        path="/register"
        /* element={isLoggedIn ? toHome() : <Register_Front />} */
        element={<Register_Front />}
      />
      <Route
        path="/login"
        /* element={isLoggedIn ? toHome() : <Login_Front />} /> */
        element={<Login_Front />}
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
