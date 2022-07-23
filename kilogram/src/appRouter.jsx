import React from "react";
import Register_Front from "./pages/Register_Front";
import Login_Front from "./pages/Login_Front";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";

function Home() {
  return <div>This is FXXcking Home</div>;
}

function Root({ isLoggedIn, userObj }) {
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

export default function AppRouter({ isLoggedIn, userObj }) {
  return (
    <BrowserRouter>
      <Root isLoggedIn={isLoggedIn} userObj={userObj} />
    </BrowserRouter>
  );
}
