import { apiClient } from "./apiClient";

// Token is now automatically added via interceptor, but we keep it for explicit calls
export const getCartApi = async (token?: string) => {
  const { data } = await apiClient.get("/api/cart");
  return data;
};

export const addToCartApi = async (
  token: string,
  payload: { medicineId: string; quantity: number }
) => {
  const { data } = await apiClient.post("/api/cart", payload);
  return data;
};

export const updateCartItemApi = async (
  token: string,
  payload: { medicineId: string; quantity: number }
) => {
  const { data } = await apiClient.put("/api/cart", payload);
  return data;
};

export const removeFromCartApi = async (token: string, medicineId: string) => {
  const { data } = await apiClient.delete(`/api/cart/${medicineId}`);
  return data;
};
