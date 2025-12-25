import { Response } from "express";
import { AuthRequest } from "../middleware/authMiddleware";
import { Order } from "../models/Order";
import { Cart } from "../models/Cart";
import { Medicine } from "../models/Medicine";

export const createOrder = async (req: AuthRequest, res: Response) => {
  const { shippingAddress, paymentMethod, prescriptionUrl } = req.body;

  const cart = await Cart.findOne({ user: req.user!._id }).populate("items.medicine");
  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  const items = cart.items.map((item: any) => ({
    medicine: item.medicine._id,
    name: item.medicine.name,
    quantity: item.quantity,
    price: item.medicine.price
  }));

  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const order = await Order.create({
    user: req.user!._id,
    items,
    totalAmount,
    shippingAddress,
    paymentMethod,
    prescriptionUrl
  });

  for (const item of cart.items as any[]) {
    await Medicine.findByIdAndUpdate(item.medicine._id, {
      $inc: { stock: -item.quantity }
    });
  }

  await Cart.deleteOne({ _id: cart._id });

  res.status(201).json(order);
};

export const getMyOrders = async (req: AuthRequest, res: Response) => {
  const orders = await Order.find({ user: req.user!._id }).sort({ createdAt: -1 });
  res.json(orders);
};
