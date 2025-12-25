"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCategories = exports.generateMedicinesByCategories = exports.generateMedicinesByCategory = exports.getMedicineById = exports.getMedicines = void 0;
const Medicine_1 = require("../models/Medicine");
const medicineGenerator_1 = require("../utils/medicineGenerator");
// Get all medicines with filters
const getMedicines = async (req, res) => {
    try {
        const { search, category, sort = "name", order = "asc" } = req.query;
        const query = {};
        // Text search
        if (search) {
            query.$text = { $search: search };
        }
        // Category filter
        if (category) {
            query.category = category;
        }
        // Sorting
        const sortOptions = {};
        if (sort === "price") {
            sortOptions.price = order === "desc" ? -1 : 1;
        }
        else {
            sortOptions.name = order === "desc" ? -1 : 1;
        }
        const medicines = await Medicine_1.Medicine.find(query).sort(sortOptions);
        res.json(medicines);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getMedicines = getMedicines;
// Get single medicine by ID
const getMedicineById = async (req, res) => {
    try {
        const medicine = await Medicine_1.Medicine.findById(req.params.id);
        if (!medicine) {
            return res.status(404).json({ message: "Medicine not found" });
        }
        res.json(medicine);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getMedicineById = getMedicineById;
// Generate and insert medicines for a category (Admin only)
const generateMedicinesByCategory = async (req, res) => {
    try {
        const { category, count = 5 } = req.body;
        if (!category) {
            return res.status(400).json({ message: "Category is required" });
        }
        const availableCategories = (0, medicineGenerator_1.getAvailableCategories)();
        if (!availableCategories.includes(category)) {
            return res.status(400).json({
                message: `Invalid category. Available: ${availableCategories.join(", ")}`
            });
        }
        const medicines = (0, medicineGenerator_1.generateMedicinesForCategory)(category, parseInt(count) || 5);
        const insertedMedicines = await Medicine_1.Medicine.insertMany(medicines);
        res.status(201).json({
            message: `Successfully generated and inserted ${insertedMedicines.length} medicines`,
            category,
            count: insertedMedicines.length,
            medicines: insertedMedicines
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.generateMedicinesByCategory = generateMedicinesByCategory;
// Generate and insert medicines for multiple categories
const generateMedicinesByCategories = async (req, res) => {
    try {
        const { categories, countPerCategory = 5 } = req.body;
        if (!categories || !Array.isArray(categories) || categories.length === 0) {
            return res.status(400).json({
                message: "Categories array is required"
            });
        }
        const availableCategories = (0, medicineGenerator_1.getAvailableCategories)();
        const invalidCategories = categories.filter((cat) => !availableCategories.includes(cat));
        if (invalidCategories.length > 0) {
            return res.status(400).json({
                message: `Invalid categories: ${invalidCategories.join(", ")}. Available: ${availableCategories.join(", ")}`
            });
        }
        const medicines = (0, medicineGenerator_1.generateMedicinesForCategories)(categories, parseInt(countPerCategory) || 5);
        const insertedMedicines = await Medicine_1.Medicine.insertMany(medicines);
        res.status(201).json({
            message: `Successfully generated and inserted ${insertedMedicines.length} medicines`,
            categories,
            countPerCategory: parseInt(countPerCategory) || 5,
            totalCount: insertedMedicines.length,
            medicines: insertedMedicines
        });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.generateMedicinesByCategories = generateMedicinesByCategories;
// Get available categories
const getCategories = async (_req, res) => {
    try {
        const categories = (0, medicineGenerator_1.getAvailableCategories)();
        res.json({ categories });
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getCategories = getCategories;
