import { useState, useEffect } from "react";
import { getMesOffres } from "../Service/OffreService";
import {
  getCandidaturesParOffre,
  updateStatutCandidature,
} from "../Service/CandidatureService";

function DashboardEmployeur({ user }) {
  const [offres, setOffres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [offreOuverte, setOffreOuverte] = useState(null);
  const [candidatures, setCandidatures] = useState([]);
  const [loadingCandidatures, setLoadingCandidatures] = useState(false);

  useEffect(() => {
    const loadOffres = async () => {
      try {
        const data = await getMesOffres();
        setOffres(data);
      } catch (error) {
        console.error("Erreur chargement des offres:", error);
      } finally {
        setLoading(false);
      }
    };
    loadOffres();
  }, []);

  const handleVoirCandidatures = async (offreId) => {
    if (offreOuverte === offreId) {
      setOffreOuverte(null);
      return;
    }
    setOffreOuverte(offreId);
    setLoadingCandidatures(true);
    try {
      const data = await getCandidaturesParOffre(offreId);
      setCandidatures(data);
    } catch (error) {
      console.error("Erreur chargement candidatures:", error);
    } finally {
      setLoadingCandidatures(false);
    }
  };

  const handleChangerStatut = async (candidatureId, nouveauStatut) => {
    try {
      await updateStatutCandidature(candidatureId, nouveauStatut);
      setCandidatures(
        candidatures.map((c) =>
          c._id === candidatureId ? { ...c, status: nouveauStatut } : c,
        ),
      );
    } catch (error) {
      console.error("Erreur changement de statut:", error);
    }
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
      <p>Voici les offres que vous avez publiées</p>

      <div className="statsRapides">
        <div className="statCard">
          <span className="statNombre">{offres.length}</span>
          <span>Offres publiées</span>
        </div>
        <div className="statCard">
          <span className="statNombre">
            {offres.reduce(
              (total, o) => total + (o.nombreCandidatures || 0),
              0,
            )}
          </span>
          <span>Candidatures reçues</span>
        </div>
      </div>

      {loading && <p>Chargement...</p>}

      <div className="listeOffresDash">
        {!loading && offres.length === 0 && (
          <p>Vous n'avez publié aucune offre pour le moment.</p>
        )}
        {offres.map((offre) => (
          <div key={offre._id}>
            <div
              className="carteOffreDash"
              onClick={() => handleVoirCandidatures(offre._id)}
              style={{ cursor: "pointer" }}
            >
              <div>
                <h3>{offre.titre}</h3>
                <p>
                  {offre.localisation} — {offre.typeContrat}
                </p>
              </div>
              <span className="badge">
                {offre.nombreCandidatures || 0} candidature(s)
              </span>
            </div>

            {offreOuverte === offre._id && (
              <div className="listeCandidatures">
                {loadingCandidatures && <p>Chargement des candidatures...</p>}
                {!loadingCandidatures && candidatures.length === 0 && (
                  <p>Aucune candidature pour cette offre.</p>
                )}
                {!loadingCandidatures &&
                  candidatures.map((c) => (
                    <div className="carteCandidat" key={c._id}>
                      <div>
                        <p className="nomCandidat">
                          {c.candidatId?.prenom} {c.candidatId?.nom}
                        </p>
                        <p className="emailCandidat">{c.candidatId?.email}</p>
                        <span className="statutActuel">
                          {statutTexte(c.status)}
                        </span>
                      </div>
                      <div className="actionsCandidat">
                        <button
                          className="btnAccepter"
                          onClick={() => handleChangerStatut(c._id, "accepter")}
                          disabled={c.status === "accepter"}
                        >
                          Accepter
                        </button>
                        <button
                          className="btnRefuser"
                          onClick={() => handleChangerStatut(c._id, "refuser")}
                          disabled={c.status === "refuser"}
                        >
                          Refuser
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardEmployeur;
