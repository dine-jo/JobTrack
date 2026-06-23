import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Navbar from "./Navbar";
import { BrowserRouter, Routes, Route} from "react-router-dom";
import Acceuil from "./pages/Acceuil";
import Postuler from "./pages/Postuler";
import Deposer from "./pages/Deposer";
import Contacte from "./pages/Contacte";
 

function App() {
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Acceuil/>}/>
      <Route path="/Postuler" element={<Postuler/>}/>
      <Route path="/Deposer" element={<Deposer/>}/>
      <Route path="/Contacte" element={<Contacte/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
