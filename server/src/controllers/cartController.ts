import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import { Cart } from "../models/Cart";

export const getCart = async (req: AuthRequest, res: Response) => {
  const cart = await Cart.findOne({ user: req.user!._id }).populate("items.medicine");
  res.json(cart || { items: [] });
};

export const addToCart = async (req: AuthRequest, res: Response) => {
  const { medicineId, quantity } = req.body;
  let cart = await Cart.findOne({ user: req.user!._id });

  if (!cart) {
    cart = new Cart({ user: req.user!._id, items: [] });
  }

  const existingItem = cart.items.find(
    (item) => item.medicine.toString() === medicineId
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.items.push({ medicine: medicineId, quantity });
  }

  await cart.save();
  res.status(201).json(cart);
};

export const updateCartItem = async (req: AuthRequest, res: Response) => {
  const { medicineId, quantity } = req.body;
  const cart = await Cart.findOne({ user: req.user!._id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  const item = cart.items.find((i) => i.medicine.toString() === medicineId);
  if (!item) return res.status(404).json({ message: "Item not found" });

  item.quantity = quantity;
  await cart.save();
  res.json(cart);
};

export const removeFromCart = async (req: AuthRequest, res: Response) => {
  const { medicineId } = req.params;
  const cart = await Cart.findOne({ user: req.user!._id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter((i) => i.medicine.toString() !== medicineId);
  await cart.save();
  res.json(cart);
};
