import { httpClient } from "../httpClient";

export const loginUser = (credentials) => {
  try {
    return httpClient.post("/auth/login", credentials);
  } catch (error) {
    console.error("Error logging in:", error);
    throw error;
  }
};

export const registerUser = (userData) => {
  try {
    return httpClient.post("/auth/register", userData);
  } catch (error) {
    console.error("Error registering user:", error);
    throw error;
  }
};

export const forgotPassword = (data) =>
  httpClient.post("/auth/forgot-password", data);

export const resetPassword = (data) =>
  httpClient.post("/auth/reset-password", data);

export const getProfile = async () => (await httpClient.get("/profile")).data;

export const updateProfile = async (profile) =>
  (await httpClient.put("/profile", profile)).data;

export const changePassword = (passwords) =>
  httpClient.post("/profile/change-password", passwords);

export const deleteAccount = (data) =>
  httpClient.post("/profile/delete-account", data);

export const sendFeedback = (data) => httpClient.post("/feedback", data);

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

export const getApplications = async () => {
  try {
    const response = await httpClient.get("/application/get");
    return response.data;
  } catch (error) {
    console.error("Error fetching applications:", error);
    throw error;
  }
};

export const createApplication = async (applicationData) => {
  try {
    const response = await httpClient.post(
      "/application/create",
      applicationData,
    );
    return response.data;
  } catch (error) {
    console.error("Error creating application:", error);
    throw error;
  }
};

export const updateApplication = async ({ id, data }) => {
  try {
    const response = await httpClient.put(`/application/update?id=${id}`, data);
    return response.data;
  } catch (error) {
    console.error("Error updating application:", error);
    throw error;
  }
};

export const deleteApplication = async (applicationId) => {
  try {
    const response = await httpClient.delete(
      `/application/delete?id=${applicationId}`,
    );
    return response.data;
  } catch (error) {
    console.error("Error deleting application:", error);
    throw error;
  }
};
