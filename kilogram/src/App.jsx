import { useState } from "react";
import "./App.css";
import CreateUser from "./CreateUser";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <CreateUser />
    </div>
  );
}

export default App;
