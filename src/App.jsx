import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./components/dashboard/Header";
import Dongxe from "./components/dongxe/dongxe";

function App() {
  const [name, setName] = useState("");
  return (
    <>
      <Header name={name} setName={setName} />
      <Dongxe name={name} setName={setName} />
    </>
  );
}

export default App;
