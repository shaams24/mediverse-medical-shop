import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { Medicine } from "../models/Medicine";
import { generateMedicinesForCategories, getAvailableCategories } from "../utils/medicineGenerator";

// Load environment variables
dotenv.config({ path: path.join(__dirname, "../..", ".env") });

const MONGO_URI = process.env.MONGO_URI || "";

async function seedDatabase() {
  try {
    console.log("🔌 Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected\n");

    // Check if medicines already exist
    const existingCount = await Medicine.countDocuments();
    if (existingCount > 0) {
      console.log(`⚠️  Database already has ${existingCount} medicines.`);
      console.log("   Do you want to clear and reseed? (This will delete all existing medicines)");
      console.log("   To reseed, delete medicines first or use: npm run seed:clear\n");
      return;
    }

    console.log("🌱 Starting database seeding...\n");

    // Get all available categories
    const categories = getAvailableCategories();
    console.log(`📋 Categories to seed: ${categories.join(", ")}\n`);

    // Generate medicines for all categories (10 per category)
    const medicines = generateMedicinesForCategories(categories, 10);

    console.log(`💊 Generated ${medicines.length} medicine templates\n`);
    console.log("💾 Inserting into database...");

    // Insert medicines
    const inserted = await Medicine.insertMany(medicines);

    console.log(`\n✅ Successfully inserted ${inserted.length} medicines!`);
    console.log(`\n📊 Breakdown by category:`);
    
    const categoryCounts: { [key: string]: number } = {};
    inserted.forEach((med) => {
      categoryCounts[med.category] = (categoryCounts[med.category] || 0) + 1;
    });
    
    Object.entries(categoryCounts).forEach(([cat, count]) => {
      console.log(`   ${cat}: ${count} medicines`);
    });

    console.log("\n🎉 Database seeding complete!");
    console.log("\n💡 Next steps:");
    console.log("   1. Start your backend: npm run dev");
    console.log("   2. Start your frontend: cd ../client && npm run dev");
    console.log("   3. Open http://localhost:5173 in your browser");

    process.exit(0);
  } catch (error: any) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

// Run seed
seedDatabase();





