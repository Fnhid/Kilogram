import { async } from "@firebase/util";
import { React, useState, useEffect } from "react";
import "./App.css";
import AppRouter from "./appRouter";
import { Auth } from "./firebase.js";
import useStore from "./store";

function App() {
  const [init, setInit] = useState(false);
  const { setDisplayName, setUid, setIsLoggedIn, setPhotoURL } = useStore();

  useEffect(() => {
    Auth.onAuthStateChanged((user) => {
      if (user) {
        setDisplayName(user.displayName);
        setUid(user.uid);
        setPhotoURL(user.photoURL);
        setIsLoggedIn(true);
        console.log(user.photoURL);
      } else {
        setIsLoggedIn(false);
      }
      setInit(true);
    });
  }, []);

  /*   const refreshUser = () => {
    const user = Auth.currentUser;
    setDisplayName(user.displayName);
    setUid(user.uid);
    setIsLoggedIn(true);
  }; */
  return <>{init ? <AppRouter /> : "Initializing..."}</>;
}

export default App;
