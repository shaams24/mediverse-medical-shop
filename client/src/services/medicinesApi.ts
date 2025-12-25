import { apiClient } from "./apiClient";

export const getMedicinesApi = async (params: {
  search?: string;
  category?: string;
  sort?: string;
  order?: string;
}) => {
  try {
    const { data } = await apiClient.get("/api/medicines", { params });
    // Ensure we return an array
    if (Array.isArray(data)) {
      return data;
    }
    // Handle different response formats
    return data?.medicines || data?.data || [];
  } catch (error: any) {
    console.error("API Error:", error);
    throw error;
  }
};

export const getMedicineByIdApi = async (id: string) => {
  try {
    const { data } = await apiClient.get(`/api/medicines/${id}`);
    return data;
  } catch (error: any) {
    console.error("API Error:", error);
    throw error;
  }
};
