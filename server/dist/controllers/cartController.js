"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeFromCart = exports.updateCartItem = exports.addToCart = exports.getCart = void 0;
const Cart_1 = require("../models/Cart");
const getCart = async (req, res) => {
    const cart = await Cart_1.Cart.findOne({ user: req.user._id }).populate("items.medicine");
    res.json(cart || { items: [] });
};
exports.getCart = getCart;
const addToCart = async (req, res) => {
    const { medicineId, quantity } = req.body;
    let cart = await Cart_1.Cart.findOne({ user: req.user._id });
    if (!cart) {
        cart = new Cart_1.Cart({ user: req.user._id, items: [] });
    }
    const existingItem = cart.items.find((item) => item.medicine.toString() === medicineId);
    if (existingItem) {
        existingItem.quantity += quantity;
    }
    else {
        cart.items.push({ medicine: medicineId, quantity });
    }
    await cart.save();
    res.status(201).json(cart);
};
exports.addToCart = addToCart;
const updateCartItem = async (req, res) => {
    const { medicineId, quantity } = req.body;
    const cart = await Cart_1.Cart.findOne({ user: req.user._id });
    if (!cart)
        return res.status(404).json({ message: "Cart not found" });
    const item = cart.items.find((i) => i.medicine.toString() === medicineId);
    if (!item)
        return res.status(404).json({ message: "Item not found" });
    item.quantity = quantity;
    await cart.save();
    res.json(cart);
};
exports.updateCartItem = updateCartItem;
const removeFromCart = async (req, res) => {
    const { medicineId } = req.params;
    const cart = await Cart_1.Cart.findOne({ user: req.user._id });
    if (!cart)
        return res.status(404).json({ message: "Cart not found" });
    cart.items = cart.items.filter((i) => i.medicine.toString() !== medicineId);
    await cart.save();
    res.json(cart);
};
exports.removeFromCart = removeFromCart;
