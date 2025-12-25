import { apiClient } from "./apiClient";

// Token is now automatically added via interceptor
export const createOrderApi = async (token: string, payload: any) => {
  const { data } = await apiClient.post("/api/orders", payload);
  return data;
};

export const getMyOrdersApi = async (token: string) => {
  const { data } = await apiClient.get("/api/orders/mine");
  return data;
};
