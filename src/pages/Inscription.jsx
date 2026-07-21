import "./Inscription.css";
import { useState } from "react";
import { register } from "../Service/AuthService";
import { useNavigate, Link } from "react-router-dom";

function Inscription() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    password: "",
    role: "candidat",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(formData);
      navigate("/Connexion");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Une erreur s'est produite lors de l'inscription.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div>
        <h2>INSCRIPTION</h2>
        <p>
          Inscrivez-vous ici pas rapport a vos besoins (employeur ou candidat)
          pour accéder à votre compte
        </p>

        <form className="forminscription" onSubmit={handleSubmit}>
          <label htmlFor="nom">Nom</label>
          <input
            type="text"
            name="nom"
            id="nom"
            value={formData.nom}
            onChange={handleChange}
            placeholder="votre nom"
            required
          />

          <label htmlFor="prenom">Prenom</label>
          <input
            type="text"
            name="prenom"
            id="prenom"
            value={formData.prenom}
            onChange={handleChange}
            placeholder="votre prenom"
            required
          />

          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="votre email"
            required
          />

          <label htmlFor="password">Mot de passe</label>
          <input
            type="password"
            name="password"
            id="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="votre mot de passe"
            required
          />

          <label htmlFor="role">Vous etes:</label>
          <select
            name="role"
            id="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="recruteur">Employeur</option>
            <option value="candidat">Candidat</option>
          </select>

          {error && <p className="erreur">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Inscription en cours..." : "S'inscrire"}
          </button>
        </form>

        <p>
          Déjà un compte ? <Link to="/Connexion">Connectez-vous</Link>
        </p>
      </div>
    </section>
  );
}

export default Inscription;
