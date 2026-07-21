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
import Inscription from "./pages/Inscription";
import Connexion from "./pages/Connexion";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
 

function App() {
  return (
    
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Acceuil/>}/>
      <Route path="/Postuler" element={
        <ProtectedRoute>
          <Postuler/>
        </ProtectedRoute>
      }/>
      <Route path="/Deposer" element={
        <ProtectedRoute>
          <Deposer/>
        </ProtectedRoute>
      }/>
      <Route path="/Contacte" element={<Contacte/>}/>
      <Route path="/Inscription" element={<Inscription/>}/>
      <Route path="/Connexion" element={<Connexion/>}/>
      <Route path="/Dashboard" element={
        <ProtectedRoute>
          <Dashboard/>
        </ProtectedRoute>
      }/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
