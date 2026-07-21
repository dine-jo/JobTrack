import { useState, useEffect } from "react";
import { getAllOffres } from "../Service/OffreService";
import { postuler } from "../Service/CandidatureService";
import "./Postuler.css";

function Postuler() {
  const [offres, setOffres] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [loading, setLoading] = useState(true);
  const [messageParOffre, setMessageParOffre] = useState({});
  const [candidatureEnCours, setCandidatureEnCours] = useState(null);

  useEffect(() => {
    const loadOffres = async () => {
      try {
        const data = await getAllOffres();
        setOffres(data);
      } catch (error) {
        console.error("Erreur chargement offres:", error);
      } finally {
        setLoading(false);
      }
    };
    loadOffres();
  }, []);

  const handlePostuler = async (offreId) => {
    setCandidatureEnCours(offreId);
    try {
      await postuler(offreId);
      setMessageParOffre({
        ...messageParOffre,
        [offreId]: { type: "succes", texte: "Candidature envoyée !" },
      });
    } catch (error) {
      const texte =
        error.response?.data?.message ||
        "Erreur lors de l'envoi de la candidature.";
      setMessageParOffre({
        ...messageParOffre,
        [offreId]: { type: "erreur", texte },
      });
    } finally {
      setCandidatureEnCours(null);
    }
  };

  const offresFiltrees = offres.filter((offre) =>
    offre.titre.toLowerCase().includes(recherche.toLowerCase()),
  );

  return (
    <section className="postuler">
      <h2>OFFRES D'EMPLOI</h2>
      <p>Trouvez l'emploi qui correspond à vos compétences</p>

      <input
        type="text"
        placeholder="Rechercher un poste..."
        className="recherche"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {loading && <p>Chargement des offres...</p>}

      <div className="listeOffres">
        {!loading && offresFiltrees.length === 0 && (
          <p>Aucune offre disponible pour le moment.</p>
        )}
        {offresFiltrees.map((offre) => (
          <div className="carteOffre" key={offre._id}>
            <h3>{offre.titre}</h3>
            <p>{offre.description}</p>
            <div className="tags">
              <span>{offre.localisation}</span>
              <span>{offre.typeContrat}</span>
              {offre.salaire && <span>{offre.salaire} FCFA</span>}
            </div>

            {messageParOffre[offre._id] && (
              <p
                className={
                  messageParOffre[offre._id].type === "succes"
                    ? "succes"
                    : "erreur"
                }
              >
                {messageParOffre[offre._id].texte}
              </p>
            )}

            <button
              onClick={() => handlePostuler(offre._id)}
              disabled={candidatureEnCours === offre._id}
            >
              {candidatureEnCours === offre._id
                ? "Envoi en cours..."
                : "Postuler"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Postuler;
