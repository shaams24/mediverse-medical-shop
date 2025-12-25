import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { getCartApi } from "../services/cartApi";

export interface CartItem {
  medicineId: string;
  name: string;
  price: number;
  quantity: number;
  requiresPrescription?: boolean;
}

interface CartContextValue {
  items: CartItem[];
  setItems: React.Dispatch<React.SetStateAction<CartItem[]>>;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const { token } = useAuth();

  useEffect(() => {
    const load = async () => {
      if (!token) {
        setItems([]);
        return;
      }
      try {
        const data = await getCartApi(token);
        if (data?.items) {
          const mapped = data.items.map((i: any) => ({
            medicineId: i.medicine?._id || i.medicine?.id,
            name: i.medicine?.name,
            price: i.medicine?.price,
            quantity: i.quantity,
            requiresPrescription: i.medicine?.requiresPrescription
          }));
          setItems(mapped);
        } else {
          setItems([]);
        }
      } catch (error: any) {
        console.error("Error loading cart:", error);
        // Don't show error if it's just a 401 (not logged in)
        if (error.response?.status !== 401) {
          setItems([]);
        }
      }
    };
    load();
  }, [token]);

  return (
    <CartContext.Provider value={{ items, setItems }}>{children}</CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
