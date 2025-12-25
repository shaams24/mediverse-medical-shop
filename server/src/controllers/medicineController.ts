import { Response } from "express";
import { Medicine } from "../models/Medicine";
import { AuthRequest } from "../middleware/authMiddleware";
import { 
  generateMedicine, 
  generateMedicinesForCategory, 
  generateMedicinesForCategories,
  getAvailableCategories,
  MedicineCategory 
} from "../utils/medicineGenerator";

// Get all medicines with filters
export const getMedicines = async (req: AuthRequest, res: Response) => {
  try {
    const { search, category, sort = "name", order = "asc" } = req.query;

    const query: any = {};

    // Text search - use regex if text index not available
    if (search) {
      try {
        query.$text = { $search: search as string };
      } catch (e) {
        // Fallback to regex if text index not available
        query.$or = [
          { name: { $regex: search as string, $options: "i" } },
          { category: { $regex: search as string, $options: "i" } },
          { description: { $regex: search as string, $options: "i" } }
        ];
      }
    }

    // Category filter
    if (category) {
      query.category = category;
    }

    // Sorting
    const sortOptions: any = {};
    if (sort === "price") {
      sortOptions.price = order === "desc" ? -1 : 1;
    } else {
      sortOptions.name = order === "desc" ? -1 : 1;
    }

    const medicines = await Medicine.find(query).sort(sortOptions).limit(100);

    // Return array directly
    res.json(medicines);
  } catch (error: any) {
    console.error("Error fetching medicines:", error);
    res.status(500).json({ 
      message: error.message || "Failed to fetch medicines",
      error: process.env.NODE_ENV === "development" ? error.stack : undefined
    });
  }
};

// Get single medicine by ID
export const getMedicineById = async (req: AuthRequest, res: Response) => {
  try {
    const medicine = await Medicine.findById(req.params.id);
    if (!medicine) {
      return res.status(404).json({ message: "Medicine not found" });
    }
    res.json(medicine);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Generate and insert medicines for a category (Admin only)
export const generateMedicinesByCategory = async (req: AuthRequest, res: Response) => {
  try {
    const { category, count = 5 } = req.body;

    if (!category) {
      return res.status(400).json({ message: "Category is required" });
    }

    const availableCategories = getAvailableCategories();
    if (!availableCategories.includes(category as MedicineCategory)) {
      return res.status(400).json({ 
        message: `Invalid category. Available: ${availableCategories.join(", ")}` 
      });
    }

    const medicines = generateMedicinesForCategory(
      category as MedicineCategory,
      parseInt(count as string) || 5
    );

    const insertedMedicines = await Medicine.insertMany(medicines);

    res.status(201).json({
      message: `Successfully generated and inserted ${insertedMedicines.length} medicines`,
      category,
      count: insertedMedicines.length,
      medicines: insertedMedicines
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Generate and insert medicines for multiple categories
export const generateMedicinesByCategories = async (req: AuthRequest, res: Response) => {
  try {
    const { categories, countPerCategory = 5 } = req.body;

    if (!categories || !Array.isArray(categories) || categories.length === 0) {
      return res.status(400).json({ 
        message: "Categories array is required" 
      });
    }

    const availableCategories = getAvailableCategories();
    const invalidCategories = categories.filter(
      (cat: string) => !availableCategories.includes(cat as MedicineCategory)
    );

    if (invalidCategories.length > 0) {
      return res.status(400).json({ 
        message: `Invalid categories: ${invalidCategories.join(", ")}. Available: ${availableCategories.join(", ")}` 
      });
    }

    const medicines = generateMedicinesForCategories(
      categories as MedicineCategory[],
      parseInt(countPerCategory as string) || 5
    );

    const insertedMedicines = await Medicine.insertMany(medicines);

    res.status(201).json({
      message: `Successfully generated and inserted ${insertedMedicines.length} medicines`,
      categories,
      countPerCategory: parseInt(countPerCategory as string) || 5,
      totalCount: insertedMedicines.length,
      medicines: insertedMedicines
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Get available categories
export const getCategories = async (_req: AuthRequest, res: Response) => {
  try {
    const categories = getAvailableCategories();
    res.json({ categories });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
