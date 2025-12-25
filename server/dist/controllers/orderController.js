"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMyOrders = exports.createOrder = void 0;
const Order_1 = require("../models/Order");
const Cart_1 = require("../models/Cart");
const Medicine_1 = require("../models/Medicine");
const createOrder = async (req, res) => {
    const { shippingAddress, paymentMethod, prescriptionUrl } = req.body;
    const cart = await Cart_1.Cart.findOne({ user: req.user._id }).populate("items.medicine");
    if (!cart || cart.items.length === 0) {
        return res.status(400).json({ message: "Cart is empty" });
    }
    const items = cart.items.map((item) => ({
        medicine: item.medicine._id,
        name: item.medicine.name,
        quantity: item.quantity,
        price: item.medicine.price
    }));
    const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = await Order_1.Order.create({
        user: req.user._id,
        items,
        totalAmount,
        shippingAddress,
        paymentMethod,
        prescriptionUrl
    });
    for (const item of cart.items) {
        await Medicine_1.Medicine.findByIdAndUpdate(item.medicine._id, {
            $inc: { stock: -item.quantity }
        });
    }
    await Cart_1.Cart.deleteOne({ _id: cart._id });
    res.status(201).json(order);
};
exports.createOrder = createOrder;
const getMyOrders = async (req, res) => {
    const orders = await Order_1.Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
};
exports.getMyOrders = getMyOrders;
