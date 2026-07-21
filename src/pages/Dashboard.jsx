import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getMe, logout } from "../Service/AuthService";
import DashboardEmployeur from "./DashboardEmployeur";
import DashboardCandidat from "./DashboardCandidat";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await getMe();
        setUser(data.user);
      } catch (error) {
        logout();
        navigate("/Connexion");
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, [navigate]);

  if (loading) return <p className="chargement">Chargement...</p>;
  if (!user) return null;

  return (
    <section className="dashboard">
      {user.role === "recruteur" ? (
        <DashboardEmployeur user={user} />
      ) : (
        <DashboardCandidat user={user} />
      )}
    </section>
  );
}

export default Dashboard;
