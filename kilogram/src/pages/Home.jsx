import React from "react";
import App from "../App";
import useStore from "../store";

export default function Home() {
  const {
    displayName,
    uid,
    isLoggedIn,
    setDisplayName,
    setUid,
    setIsLoggedIn,
  } = useStore();

  return (
    <div>
      this is home
      <p>{displayName}</p>
      <p>{uid}</p>
    </div>
  );
}
