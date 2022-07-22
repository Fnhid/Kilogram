import { React, useState, useEffect } from "react";
import "./App.css";
import AppRouter from "./appRouter";
import { Auth } from "./firebase.js";

function App() {
  const [init, setInit] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userObj, setUserObj] = useState(null);
  useEffect(() => {
    Auth.onAuthStateChanged((user) => {
      if (user) {
        setUserObj({
          displayName: user.email,
          uid: user.uid,
        });
        setIsLoggedIn(true);
      } else {
        setIsLoggedIn(false);
        setUserObj(null);
      }
      setInit(true);
    });
  }, []);

  const refreshUser = () => {
    const user = Auth.currentUser;
    setUserObj({
      displayName: user.email,
      uid: user.uid,
    });
  };
  return <AppRouter isLoggedIn={isLoggedIn} userObj={userObj} />;
}

export default App;
