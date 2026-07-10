import { useState } from "react";

import Butons from "../Butons";
import "./Acceuil.css";
import Tooggletext from "../assets/composants/Toggletext";
import bg from "../assets/backjob.jpeg";
import Footers from "../assets/composants/Footers";

function Acceuil() {
  return (
    <section>
      <section className="hook" style={{ backgroundImage: `url(${bg})` }}>
        <div className="porte">
          <h1> <strong>JobTrack</strong>, emplois assurer</h1>
          <p>
            JobTrack est un entreprise qui vous propose des emplois de votre
            choix et aussi lentretien d'embouche directement quand vous serriez
            selectionner afin de vous facilite les deplacemen unitile a vous
            employers et aussi employeurs
          </p>
          <Butons texte="SERVICES" />
        </div>
        <div>
          
        </div>
      </section>
      <section className="apropos">
        <div>
          <h2>
            A PROPOS 
          </h2>
          <hr></hr>
          <p>
            JobTrack comme sont nom l'indique est un entreprise charger
            d'offrire des emplois au personne en besoins sans qu'il ne se
            déplace afin de gagner de l'argent pour subvenirer a leurs besoins
            et également permettre au entreprise ou personne en besoins de
            recrutement de pouvoire recruter facilementsans egalement se
            déplacer des personnes competant et discipiner pour le developement
            et le bon fonctionner de leurs entreprise ou activiters.
          </p>
        </div>
        <Tooggletext />
      </section>
      <Footers />
    </section>
  );
}

export default Acceuil;
