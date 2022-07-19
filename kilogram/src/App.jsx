import { useState } from "react";
import "./App.css";
import CreateUser from "./CreateUser";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route exact path="/sign_up" element={<CreateUser />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
