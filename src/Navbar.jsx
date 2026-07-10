import Butons  from "./Butons";
import Logo from "./assets/joblogo.jpeg";
import { Link } from "react-router-dom";



function Navbar () {
    return (
      <section>
        
      <nav className="nave">
        <img src={Logo} alt="logo"  className="logo" />
        <div className="pages">
        <Link to="/" className="liens">ACCEUIL</Link>
        <Link to="/Postuler" className="liens">POSTULER</Link>
        <Link to="/Deposer" className="liens">DEPOSER</Link>
        <Link to="/Contacte" className="liens">CONTACTEZ-NOUS</Link>
         </div>
         <div className="btnnav">
         <Link to="/Inscription">
         <Butons texte= "INSCRIPTION"/>
         </Link>
         <Link to="/Connexion">
         <Butons texte= "CONNEXION"/>
         </Link>
         </div>
      </nav>
      </section>
    );
}

export default Navbar;