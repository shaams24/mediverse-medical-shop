import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { Medicine } from "../server/src/models/Medicine";
import { medicinesSeedData } from "./medicinesSeedData";
import { generateMedicinesForCategories, getAvailableCategories } from "../server/src/utils/medicineGenerator";

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/mediverse";

const run = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected for seeding");

    // Clear existing medicines
    await Medicine.deleteMany({});
    console.log("Cleared existing medicines");

    // Option 1: Use AI-generated medicines for all categories
    const allCategories = getAvailableCategories();
    const aiGeneratedMedicines = generateMedicinesForCategories(allCategories, 5);
    
    // Option 2: Also include original seed data
    const allMedicines = [...medicinesSeedData, ...aiGeneratedMedicines];

    await Medicine.insertMany(allMedicines);
    console.log(`✅ Successfully seeded ${allMedicines.length} medicines`);
    console.log(`   - ${medicinesSeedData.length} from seed data`);
    console.log(`   - ${aiGeneratedMedicines.length} AI-generated`);
    console.log(`   - Categories: ${allCategories.join(", ")}`);

    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

run();
