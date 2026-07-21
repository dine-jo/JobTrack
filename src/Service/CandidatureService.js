import api from "./api";

export const postuler = async (offreId) => {
  const response = await api.post("/candidatures", { offreId });
  return response.data;
};

export const getMesCandidatures = async () => {
  const response = await api.get("/candidatures/mes-candidatures");
  return response.data;
};

export const updateStatutCandidature = async (candidatureId, status) => {
  const response = await api.patch(`/candidatures/${candidatureId}/statut`, {
    status,
  });
  return response.data;
};

export const getCandidaturesParOffre = async (offreId) => {
  const response = await api.get(`/candidatures/offre/${offreId}`);
  return response.data;
};
