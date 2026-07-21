import { Link, useNavigate } from "react-router-dom";
import { logout } from "./Service/AuthService";
import Logo from "./assets/joblogo.jpeg";
import Butons from "./Butons";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    logout();
    navigate("/Connexion");
  };

  return (
    <nav className="nave">
      <img src={Logo} alt="logo" className="logo" />
      <div className="pages">
        <Link to="/" className="liens">ACCEUIL</Link>
        <Link to="/Postuler" className="liens">POSTULER</Link>
        <Link to="/Deposer" className="liens">DEPOSER</Link>
        <Link to="/Contacte" className="liens">CONTACTEZ-NOUS</Link>
      </div>
      <div className="btnnav">
        {token ? (
          <>
            <Link to="/Dashboard">
              <Butons texte="DASHBOARD" />
            </Link>
            <button className="btnDeconnexion" onClick={handleLogout}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link to="/Inscription">
              <Butons texte="INSCRIPTION" />
            </Link>
            <Link to="/Connexion">
              <Butons texte="CONNEXION" />
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;