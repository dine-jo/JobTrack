import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createOffre } from "../Service/OffreService";
import "./Deposer.css";

function Deposer() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    titre: "",
    description: "",
    typeContrat: "CDI",
    localisation: "",
    salaire: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await createOffre(formData);
      setSuccess("Offre publiée avec succès !");
      setFormData({
        titre: "",
        description: "",
        typeContrat: "CDI",
        localisation: "",
        salaire: "",
      });
      setTimeout(() => navigate("/Dashboard"), 1500);
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Une erreur s'est produite lors de la publication.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="deposer">
      <h2>PUBLIER UNE OFFRE</h2>
      <p>Décrivez le poste pour trouver le candidat idéal</p>

      <form className="formdeposer" onSubmit={handleSubmit}>
        <label htmlFor="titre">Titre du poste</label>
        <input
          type="text"
          name="titre"
          id="titre"
          value={formData.titre}
          onChange={handleChange}
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          name="description"
          id="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          required
        ></textarea>

        <label htmlFor="localisation">Localisation</label>
        <input
          type="text"
          name="localisation"
          id="localisation"
          value={formData.localisation}
          onChange={handleChange}
          required
        />

        <label htmlFor="typeContrat">Type de contrat</label>
        <select
          name="typeContrat"
          id="typeContrat"
          value={formData.typeContrat}
          onChange={handleChange}
        >
          <option value="CDI">CDI</option>
          <option value="CDD">CDD</option>
          <option value="Stage">Stage</option>
          <option value="Freelance">Freelance</option>
        </select>

        <label htmlFor="salaire">Salaire (optionnel)</label>
        <input
          type="number"
          name="salaire"
          id="salaire"
          value={formData.salaire}
          onChange={handleChange}
        />

        {error && <p className="erreur">{error}</p>}
        {success && <p className="succes">{success}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Publication en cours..." : "Publier l'offre"}
        </button>
      </form>
    </section>
  );
}

export default Deposer;
