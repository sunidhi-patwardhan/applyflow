import { httpClient } from "../httpClient";

export const getPortals = async () => {
  try {
    const response = await httpClient.get("/dropdown/portal");
    return response.data;
  } catch (error) {
    console.error("Error fetching portals:", error);
    throw error;
  }
};

export const getRoles = async () => {
  try {
    const response = await httpClient.get("/dropdown/role");
    return response.data;
  } catch (error) {
    console.error("Error fetching roles:", error);
    throw error;
  }
};
