import { apiClient } from "./apiClient";

export const loginApi = async (email: string, password: string) => {
  const { data } = await apiClient.post("/api/auth/login", { email, password });
  return data;
};

export const registerApi = async (name: string, email: string, password: string) => {
  const { data } = await apiClient.post("/api/auth/register", { name, email, password });
  return data;
};
