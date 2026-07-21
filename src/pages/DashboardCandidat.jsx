import { useState, useEffect } from "react";
import { getMesCandidatures } from "../Service/CandidatureService";

function DashboardCandidat({ user }) {
  const [candidatures, setCandidatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCandidatures = async () => {
      try {
        const data = await getMesCandidatures();
        setCandidatures(data);
      } catch (err) {
        console.error("Erreur chargement candidatures:", err);
        setError("Impossible de charger vos candidatures.");
      } finally {
        setLoading(false);
      }
    };
    loadCandidatures();
  }, []);

  const statutCouleur = (status) => {
    if (status === "accepter") return "badgeVert";
    if (status === "refuser") return "badgeRouge";
    return "badgeJaune"; // en_attente
  };

  const statutTexte = (status) => {
    if (status === "accepter") return "Acceptée";
    if (status === "refuser") return "Refusée";
    return "En attente";
  };

  return (
    <div className="dashboardContenu">
      <h2>
        Bienvenue, {user.prenom} {user.nom}
      </h2>
      <p>Voici le suivi de vos candidatures</p>

      {loading && <p>Chargement de vos candidatures...</p>}
      {error && <p className="erreur">{error}</p>}

      <div className="listeOffresDash">
        {!loading && candidatures.length === 0 && (
          <p>Vous n'avez postulé à aucune offre pour le moment.</p>
        )}

        {candidatures.map((c) => (
          <div className="carteOffreDash" key={c._id}>
            <div>
              <h3>{c.offreId?.titre}</h3>
              <p>
                {c.offreId?.localisation} — {c.offreId?.typeContrat}
              </p>
            </div>
            <span className={`badge ${statutCouleur(c.status)}`}>
              {statutTexte(c.status)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardCandidat;
