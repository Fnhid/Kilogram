import React from "react";
import Button from "../assets/Button";
import useStore from "../store";
import { Auth } from "../firebase";
export default function Home() {
  const {
    displayName,
    uid,
    isLoggedIn,
    setDisplayName,
    setUid,
    setIsLoggedIn,
  } = useStore();
  async function handleLogOut() {
    try {
      await Auth.signOut();
      setIsLoggedIn(false);
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <div>
      this is home
      <p>{displayName}</p>
      <p>{uid}</p>
      <Button onClick={handleLogOut}>로그아웃</Button>
    </div>
  );
}
