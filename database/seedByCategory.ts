import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { Medicine } from "../server/src/models/Medicine";
import { 
  generateMedicinesForCategory, 
  getAvailableCategories,
  MedicineCategory 
} from "../server/src/utils/medicineGenerator";

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mediverse";

// Get category from command line argument
const category = process.argv[2] as MedicineCategory;
const count = parseInt(process.argv[3]) || 5;

const run = async () => {
  try {
    if (!category) {
      console.log("Usage: npm run seed:category <category> [count]");
      console.log("\nAvailable categories:");
      getAvailableCategories().forEach(cat => console.log(`  - ${cat}`));
      process.exit(1);
    }

    const availableCategories = getAvailableCategories();
    if (!availableCategories.includes(category)) {
      console.error(`❌ Invalid category: ${category}`);
      console.log("\nAvailable categories:");
      availableCategories.forEach(cat => console.log(`  - ${cat}`));
      process.exit(1);
    }

    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected for seeding");

    const medicines = generateMedicinesForCategory(category, count);
    await Medicine.insertMany(medicines);

    console.log(`✅ Successfully generated and inserted ${medicines.length} medicines for category: ${category}`);
    console.log("\nGenerated medicines:");
    medicines.forEach((med, index) => {
      console.log(`  ${index + 1}. ${med.name} - ৳${med.price.toFixed(2)}`);
    });

    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

run();





