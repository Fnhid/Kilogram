import { Auth } from "../firebase";

import React from "react";
import useStore from "../store";

export default function Profile() {
  const { displayName, photoURL } = useStore();
  return (
    <div>
      {displayName}
      {photoURL}
    </div>
  );
}
