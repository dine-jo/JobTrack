import api from "./api";

export const createOffre = async (offreData) => {
  const response = await api.post("/offres", offreData);
  return response.data;
};

export const getAllOffres = async () => {
  const response = await api.get("/offres");
  return response.data;
};

export const getMesOffres = async () => {
  const response = await api.get("/offres/mes-offres");
  return response.data;
};