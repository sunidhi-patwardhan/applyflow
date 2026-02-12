import axios from "axios";

export const httpClient = axios.create({
  baseURL: "https://localhost:7056/api",
  headers: {
    "Content-Type": "application/json",
  },
});
