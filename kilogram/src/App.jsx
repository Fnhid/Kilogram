import { React, useState, useEffect } from "react";
import "./App.css";
import AppRouter from "./appRouter";
import { Auth } from "./firebase.js";

function App() {
  const [init, setInit] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  useEffect(() => {
    Auth.onAuthStateChanged((user) => {
      if(user){
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
      }
      setInit(true);
    });
  }, []);
  return <AppRouter isLoggedIn={isLoggedIn}/>;
}

export default App;
