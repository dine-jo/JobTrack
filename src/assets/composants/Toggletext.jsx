import { useState } from "react";

function Tooggletext() {
    const [open1, setOpen1] = useState(false);
    const [open2, setOpen2] = useState(false);
    return (
        <section>
        <div>
        <h3 className="deploie" onClick={() => setOpen1(!open1)} style={{cursor: "pointer"}}>Employeurs</h3>
        {open1 && (
            <p>L'employeurs est lentreprise ou la personne  qui recrute, a se titre, il est charger de recruter des personnes competantent et capable de faire le ou les traveaux qu'il faut de facon competent, donc il est charger de trouver des personnes qui sont capable de faire le ou les traveaux qu'il faut pour le developement de son entreprise ou activiter.
            </p>
        )}
        </div>
        <div>
            <h3 className="deploie" onClick={() => setOpen2(!open2)} style={{cursor: "pointer"}}>Employers</h3>
            {open2 && (
                <p>L'employers est celuis qui recherche un emplois, a  se titre, il est charger de trouver l'emploie qui luis covient afin de postuler pour avoir la chance d'etre recruter pour travailler, donc il est charger de trouver l'emploie qui luis covient afin de postuler pour avoir la chance d'etre recruter pour travailler et gagner de largent pour subvenir a ses besoins et ceux de sa famille.
                </p>
            )}
        </div>
        </section>
        
    )
}

export default Tooggletext