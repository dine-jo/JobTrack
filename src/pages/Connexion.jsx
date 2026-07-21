import "./Connexion.css";
import Footers from "../assets/composants/Footers";
import { useState } from "react";
import { login } from "../Service/AuthService";
import { useNavigate } from "react-router-dom";

function Connexion() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await login({ email, password });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      navigate("/Dashboard");
    } catch (error) {
      const message =
        error.response?.data?.message ||
        "Une erreur s'est produite lors de la connexion.";

      setError(message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <section>
      <div>
        <h2>CONNEXION</h2>
        <p>Connectez-vous ici pour accéder à votre compte</p>
        <form className="formconnexion" onSubmit={handleSubmit}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="votre email"
            required
          />
          <label htmlFor="password">Mot de passe</label>
          <input
            type="password"
            name="password"
            id="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="votre mot de passe"
            required
          />

          {error && <p className="erreur">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Connexion en cours..." : "Se connecter"}
          </button>
        </form>
      </div>
      <Footers />
    </section>
  );
}
export default Connexion;
