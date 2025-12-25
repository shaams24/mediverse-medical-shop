"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateMedicine = generateMedicine;
exports.generateMedicinesForCategory = generateMedicinesForCategory;
exports.generateMedicinesForCategories = generateMedicinesForCategories;
exports.getAvailableCategories = getAvailableCategories;
const categoryTemplates = {
    "Pain Relief": {
        names: [
            "Paracetamol 500mg",
            "Ibuprofen 400mg",
            "Aspirin 100mg",
            "Diclofenac Sodium 50mg",
            "Naproxen 250mg",
            "Acetaminophen 650mg",
            "Tramadol 50mg",
            "Codeine Phosphate 30mg",
            "Mefenamic Acid 250mg",
            "Etoricoxib 60mg"
        ],
        descriptions: [
            "Effective pain reliever and fever reducer. Suitable for mild to moderate pain including headaches, muscle aches, and menstrual cramps.",
            "Non-steroidal anti-inflammatory drug (NSAID) that reduces pain, inflammation, and fever. Ideal for arthritis and muscle pain.",
            "Anti-inflammatory medication used for pain relief, fever reduction, and cardiovascular protection. Low-dose aspirin helps prevent heart attacks.",
            "Potent NSAID for treating inflammatory conditions, arthritis, and acute pain. Provides rapid relief from inflammation and discomfort.",
            "Long-acting NSAID effective for chronic pain conditions, osteoarthritis, and rheumatoid arthritis. Provides sustained pain relief.",
            "Fast-acting analgesic and antipyretic. Safe for most patients including children. Effective for headaches and body aches.",
            "Opioid analgesic for moderate to severe pain. Used post-surgery and for chronic pain management. Requires careful dosing.",
            "Opioid pain medication for moderate pain. Often combined with paracetamol for enhanced effectiveness. Controlled substance.",
            "NSAID specifically effective for menstrual pain and inflammatory conditions. Provides targeted relief for abdominal cramps.",
            "Selective COX-2 inhibitor for arthritis and acute pain. Lower risk of gastrointestinal side effects compared to traditional NSAIDs."
        ],
        dosages: [
            "1-2 tablets every 4-6 hours (max 8 tablets/day)",
            "200-400mg every 6-8 hours with food (max 1200mg/day)",
            "75-100mg once daily for cardiovascular protection",
            "50mg twice daily with meals (max 150mg/day)",
            "250-500mg twice daily (max 1000mg/day)",
            "500-1000mg every 4-6 hours (max 4000mg/day)",
            "50-100mg every 4-6 hours (max 400mg/day)",
            "30-60mg every 4-6 hours as needed",
            "250-500mg every 6-8 hours with food",
            "60-90mg once daily with or without food"
        ],
        manufacturers: [
            "ACME Pharmaceuticals Ltd.",
            "Global Med Corp",
            "HealthCare Solutions Inc.",
            "MediTech Industries",
            "PharmaCare Bangladesh",
            "BioMed Pharmaceuticals",
            "Trusted Pharma Ltd.",
            "Quality Med Corp"
        ],
        sideEffects: [
            "Nausea, dizziness, stomach upset (rare)",
            "Stomach irritation, heartburn, dizziness. Take with food.",
            "Stomach bleeding risk, allergic reactions (rare)",
            "Gastrointestinal discomfort, headache, dizziness",
            "Stomach upset, drowsiness, skin rash (uncommon)",
            "Generally well-tolerated. Rare allergic reactions.",
            "Drowsiness, nausea, constipation. Use with caution.",
            "Drowsiness, constipation, nausea. May cause dependence.",
            "Stomach upset, dizziness, skin rash",
            "Headache, dizziness, stomach discomfort (less common)"
        ],
        priceRange: { min: 2.0, max: 15.0 },
        stockRange: { min: 100, max: 1000 },
        requiresPrescription: false
    },
    "Antibiotics": {
        names: [
            "Amoxicillin 250mg",
            "Amoxicillin 500mg",
            "Azithromycin 250mg",
            "Ciprofloxacin 500mg",
            "Doxycycline 100mg",
            "Cephalexin 250mg",
            "Metronidazole 400mg",
            "Clindamycin 300mg",
            "Erythromycin 250mg",
            "Levofloxacin 500mg"
        ],
        descriptions: [
            "Broad-spectrum penicillin antibiotic effective against various bacterial infections including respiratory, urinary tract, and skin infections.",
            "Higher strength amoxicillin for more severe bacterial infections. Effective against pneumonia, bronchitis, and sinusitis.",
            "Macrolide antibiotic with extended half-life. Effective for respiratory infections, skin infections, and sexually transmitted diseases.",
            "Fluoroquinolone antibiotic for serious bacterial infections including urinary tract infections, respiratory infections, and gastrointestinal infections.",
            "Tetracycline antibiotic effective against a wide range of bacteria including acne, respiratory infections, and tick-borne diseases.",
            "First-generation cephalosporin antibiotic for skin infections, respiratory tract infections, and urinary tract infections.",
            "Antibiotic and antiprotozoal medication for anaerobic bacterial infections, gastrointestinal infections, and dental infections.",
            "Lincosamide antibiotic for serious skin and soft tissue infections, bone infections, and dental infections.",
            "Macrolide antibiotic alternative for patients allergic to penicillin. Effective for respiratory and skin infections.",
            "Advanced fluoroquinolone for complicated infections including pneumonia, urinary tract infections, and skin infections."
        ],
        dosages: [
            "250-500mg every 8 hours for 7-10 days",
            "500mg every 8 hours or 875mg every 12 hours for 7-14 days",
            "500mg on day 1, then 250mg daily for 4 days",
            "250-500mg twice daily for 7-14 days",
            "100mg twice daily for 7-14 days. Take with food and avoid dairy.",
            "250-500mg every 6 hours for 7-14 days",
            "400mg three times daily for 7-10 days. Avoid alcohol.",
            "150-300mg every 6 hours for 7-14 days",
            "250-500mg every 6-8 hours for 7-14 days",
            "250-750mg once daily for 7-14 days"
        ],
        manufacturers: [
            "Global Med Corp",
            "ACME Pharmaceuticals Ltd.",
            "BioMed Pharmaceuticals",
            "PharmaCare Bangladesh",
            "MediTech Industries",
            "HealthCare Solutions Inc.",
            "Trusted Pharma Ltd.",
            "Quality Med Corp"
        ],
        sideEffects: [
            "Diarrhea, nausea, skin rash. Complete full course.",
            "Gastrointestinal upset, diarrhea, allergic reactions. Take with food.",
            "Nausea, diarrhea, stomach pain. Generally well-tolerated.",
            "Nausea, diarrhea, dizziness. Avoid sunlight exposure.",
            "Stomach upset, photosensitivity, tooth discoloration in children. Take with food.",
            "Diarrhea, nausea, skin rash. Allergic reactions possible.",
            "Metallic taste, nausea, dark urine. Do not consume alcohol.",
            "Diarrhea (including C. diff), nausea, skin rash",
            "Stomach upset, nausea, diarrhea. Take with food.",
            "Nausea, diarrhea, tendonitis risk. Avoid in children."
        ],
        priceRange: { min: 5.0, max: 25.0 },
        stockRange: { min: 50, max: 500 },
        requiresPrescription: true
    },
    "Diabetes": {
        names: [
            "Metformin 500mg",
            "Metformin 850mg",
            "Glibenclamide 5mg",
            "Gliclazide 80mg",
            "Insulin Glargine 100IU/ml",
            "Sitagliptin 50mg",
            "Pioglitazone 15mg",
            "Glimepiride 2mg",
            "Acarbose 50mg",
            "Empagliflozin 10mg"
        ],
        descriptions: [
            "First-line medication for type 2 diabetes. Reduces glucose production in liver and improves insulin sensitivity. May aid in weight loss.",
            "Higher strength metformin for better glucose control. Effective for patients requiring higher doses. Reduces cardiovascular risk.",
            "Sulfonylurea that stimulates insulin secretion from pancreas. Effective for type 2 diabetes when diet and exercise alone are insufficient.",
            "Second-generation sulfonylurea with improved safety profile. Stimulates insulin release and improves glucose utilization.",
            "Long-acting basal insulin for type 1 and type 2 diabetes. Provides steady glucose control for 24 hours. Requires injection.",
            "DPP-4 inhibitor that enhances insulin secretion and reduces glucagon. Well-tolerated with low risk of hypoglycemia.",
            "Thiazolidinedione that improves insulin sensitivity in muscle and fat tissue. Effective for insulin resistance.",
            "Third-generation sulfonylurea with once-daily dosing. Stimulates insulin release with lower hypoglycemia risk.",
            "Alpha-glucosidase inhibitor that slows carbohydrate digestion. Reduces post-meal blood glucose spikes.",
            "SGLT2 inhibitor that promotes glucose excretion through urine. Reduces cardiovascular risk and aids weight loss."
        ],
        dosages: [
            "500mg twice daily with meals, increase gradually to 2000mg/day",
            "850mg twice daily with meals (max 2550mg/day)",
            "2.5-5mg once daily before breakfast (max 20mg/day)",
            "40-80mg once or twice daily before meals (max 320mg/day)",
            "Individualized dosing. Typically 10-20 units once daily at bedtime",
            "50-100mg once daily with or without food",
            "15-30mg once daily with or without food",
            "1-4mg once daily before breakfast (max 8mg/day)",
            "50-100mg three times daily with first bite of meals",
            "10-25mg once daily in the morning"
        ],
        manufacturers: [
            "PharmaCare Bangladesh",
            "Global Med Corp",
            "ACME Pharmaceuticals Ltd.",
            "BioMed Pharmaceuticals",
            "MediTech Industries",
            "HealthCare Solutions Inc.",
            "Trusted Pharma Ltd.",
            "Quality Med Corp"
        ],
        sideEffects: [
            "Nausea, diarrhea, stomach upset (usually temporary). Take with food.",
            "Gastrointestinal symptoms, lactic acidosis (rare). Monitor kidney function.",
            "Hypoglycemia, weight gain, skin rash. Monitor blood sugar regularly.",
            "Hypoglycemia, weight gain, gastrointestinal upset. Less common than older sulfonylureas.",
            "Hypoglycemia, injection site reactions, weight gain. Requires blood sugar monitoring.",
            "Generally well-tolerated. Rare: pancreatitis, joint pain.",
            "Weight gain, fluid retention, increased fracture risk. Monitor heart function.",
            "Hypoglycemia, dizziness, weight gain. Lower risk than older sulfonylureas.",
            "Flatulence, diarrhea, stomach discomfort. Usually improves with time.",
            "Genital infections, urinary tract infections, dehydration risk. Stay hydrated."
        ],
        priceRange: { min: 3.0, max: 30.0 },
        stockRange: { min: 50, max: 300 },
        requiresPrescription: true
    },
    "Heart Care": {
        names: [
            "Atenolol 50mg",
            "Amlodipine 5mg",
            "Losartan 50mg",
            "Enalapril 5mg",
            "Atorvastatin 20mg",
            "Aspirin 75mg",
            "Clopidogrel 75mg",
            "Furosemide 40mg",
            "Digoxin 0.25mg",
            "Carvedilol 25mg"
        ],
        descriptions: [
            "Beta-blocker for hypertension, angina, and heart rhythm disorders. Reduces heart rate and blood pressure. Protects heart after heart attack.",
            "Calcium channel blocker for hypertension and angina. Relaxes blood vessels and improves blood flow. Long-acting formulation.",
            "Angiotensin receptor blocker (ARB) for hypertension and heart failure. Protects kidneys in diabetic patients. Well-tolerated.",
            "ACE inhibitor for hypertension, heart failure, and kidney protection. Reduces risk of heart attack and stroke in high-risk patients.",
            "Statin medication for lowering cholesterol and preventing cardiovascular events. Reduces risk of heart attack and stroke significantly.",
            "Low-dose aspirin for cardiovascular protection. Prevents blood clots and reduces risk of heart attack and stroke in at-risk patients.",
            "Antiplatelet medication to prevent blood clots. Used after heart attack, stroke, or stent placement. Reduces cardiovascular events.",
            "Loop diuretic for heart failure and hypertension. Removes excess fluid from body. Helps reduce swelling and shortness of breath.",
            "Cardiac glycoside for heart failure and atrial fibrillation. Strengthens heart contractions and controls heart rate. Requires monitoring.",
            "Combined alpha and beta-blocker for hypertension, heart failure, and after heart attack. Provides comprehensive cardiovascular protection."
        ],
        dosages: [
            "25-100mg once daily. Start with 25mg and adjust based on response.",
            "2.5-10mg once daily. May take 1-2 weeks for full effect.",
            "25-100mg once or twice daily. Individualized based on blood pressure.",
            "2.5-20mg once or twice daily. Start low and increase gradually.",
            "10-80mg once daily in evening. Take with or without food.",
            "75-100mg once daily. Take with food to reduce stomach irritation.",
            "75mg once daily. Take with or without food. Do not stop suddenly.",
            "20-80mg once or twice daily. May need adjustment based on fluid status.",
            "0.125-0.25mg once daily. Requires blood level monitoring.",
            "6.25-50mg twice daily. Start low and increase gradually."
        ],
        manufacturers: [
            "HealthCare Solutions Inc.",
            "Global Med Corp",
            "ACME Pharmaceuticals Ltd.",
            "PharmaCare Bangladesh",
            "BioMed Pharmaceuticals",
            "MediTech Industries",
            "Trusted Pharma Ltd.",
            "Quality Med Corp"
        ],
        sideEffects: [
            "Fatigue, dizziness, slow heart rate, cold hands/feet. Monitor heart rate.",
            "Swelling of ankles, dizziness, flushing, headache. Usually mild.",
            "Dizziness, fatigue, elevated potassium (rare). Well-tolerated.",
            "Dry cough, dizziness, elevated potassium. Cough usually resolves.",
            "Muscle pain, liver enzyme elevation (rare), digestive issues. Monitor liver function.",
            "Stomach irritation, bleeding risk. Take with food.",
            "Bleeding risk, bruising, stomach upset. Report unusual bleeding.",
            "Dehydration, low potassium, dizziness. Stay hydrated and monitor electrolytes.",
            "Nausea, vision changes, irregular heartbeat. Requires regular monitoring.",
            "Dizziness, fatigue, slow heart rate, low blood pressure. Start gradually."
        ],
        priceRange: { min: 4.0, max: 35.0 },
        stockRange: { min: 50, max: 400 },
        requiresPrescription: true
    },
    "Skin Care": {
        names: [
            "Hydrocortisone Cream 1%",
            "Clotrimazole Cream 1%",
            "Mupirocin Ointment 2%",
            "Benzoyl Peroxide Gel 5%",
            "Salicylic Acid Ointment 2%",
            "Ketoconazole Shampoo 2%",
            "Tretinoin Cream 0.05%",
            "Fusidic Acid Cream 2%",
            "Calamine Lotion",
            "Zinc Oxide Ointment"
        ],
        descriptions: [
            "Topical corticosteroid for reducing inflammation, itching, and redness. Effective for eczema, dermatitis, and allergic skin reactions.",
            "Antifungal cream for treating fungal skin infections including athlete's foot, ringworm, and jock itch. Prevents fungal growth.",
            "Topical antibiotic for bacterial skin infections like impetigo and infected wounds. Effective against staphylococcus and streptococcus.",
            "Antibacterial and keratolytic agent for acne treatment. Reduces acne-causing bacteria and unclogs pores. May cause initial dryness.",
            "Keratolytic agent that exfoliates skin and unclogs pores. Effective for acne, warts, and calluses. Promotes skin cell turnover.",
            "Antifungal shampoo for dandruff and seborrheic dermatitis. Reduces scalp itching, flaking, and fungal overgrowth.",
            "Topical retinoid for acne and anti-aging. Promotes cell turnover, unclogs pores, and reduces fine lines. Requires sun protection.",
            "Topical antibiotic for bacterial skin infections. Effective against resistant staphylococcus. Used for impetigo and infected eczema.",
            "Soothing lotion for skin irritation, itching, and minor burns. Provides cooling relief and protects damaged skin.",
            "Protective barrier cream for diaper rash, minor burns, and skin irritation. Forms protective layer and promotes healing."
        ],
        dosages: [
            "Apply thin layer 2-3 times daily to affected area. Use for 7-14 days.",
            "Apply to affected area twice daily. Continue for 2-4 weeks even after symptoms improve.",
            "Apply small amount 2-3 times daily. Cover with dressing if needed. Use for 5-10 days.",
            "Apply once daily at bedtime. Start with lower concentration. May cause initial irritation.",
            "Apply to affected area 1-2 times daily. Avoid contact with eyes and mucous membranes.",
            "Use 2-3 times per week. Massage into scalp, leave for 5 minutes, then rinse thoroughly.",
            "Apply thin layer once daily at bedtime. Start with lower frequency. Always use sunscreen.",
            "Apply 3-4 times daily to affected area. Use for 7-10 days or as directed.",
            "Apply to affected area as needed. Shake well before use. Can be used multiple times daily.",
            "Apply liberally to affected area as needed. Change frequently for diaper rash."
        ],
        manufacturers: [
            "MediTech Industries",
            "PharmaCare Bangladesh",
            "Global Med Corp",
            "ACME Pharmaceuticals Ltd.",
            "BioMed Pharmaceuticals",
            "HealthCare Solutions Inc.",
            "Trusted Pharma Ltd.",
            "Quality Med Corp"
        ],
        sideEffects: [
            "Skin thinning with prolonged use, mild burning or stinging. Avoid long-term use on face.",
            "Mild irritation, redness, or burning at application site. Usually temporary.",
            "Mild stinging or burning. Allergic reactions rare. Stop if severe irritation occurs.",
            "Dryness, peeling, redness, initial irritation. Start gradually and use moisturizer.",
            "Mild irritation, dryness, or redness. Avoid on broken or irritated skin.",
            "Mild scalp irritation, hair loss (rare), dryness. Usually well-tolerated.",
            "Dryness, peeling, redness, increased sun sensitivity. Use sunscreen daily.",
            "Mild irritation or allergic reactions (rare). Generally well-tolerated.",
            "Generally safe. Rare allergic reactions. Discontinue if irritation occurs.",
            "Generally safe. Rare allergic reactions. Non-irritating for most users."
        ],
        priceRange: { min: 3.0, max: 20.0 },
        stockRange: { min: 100, max: 800 },
        requiresPrescription: false
    },
    "Vitamins & Supplements": {
        names: [
            "Vitamin D3 1000IU",
            "Vitamin B12 500mcg",
            "Calcium Carbonate 500mg",
            "Iron Fumarate 200mg",
            "Folic Acid 5mg",
            "Multivitamin Tablets",
            "Omega-3 Fish Oil 1000mg",
            "Vitamin C 1000mg",
            "Zinc 50mg",
            "Magnesium 400mg"
        ],
        descriptions: [
            "Essential vitamin for bone health, immune function, and calcium absorption. Particularly important for individuals with limited sun exposure.",
            "Essential B-vitamin for nerve function, red blood cell formation, and DNA synthesis. Important for vegetarians and older adults.",
            "Mineral supplement for bone health and preventing osteoporosis. Supports muscle function and nerve transmission.",
            "Iron supplement for treating and preventing iron deficiency anemia. Essential for red blood cell production and oxygen transport.",
            "B-vitamin essential for cell division and DNA synthesis. Critical during pregnancy for preventing neural tube defects.",
            "Comprehensive daily supplement containing essential vitamins and minerals. Supports overall health and fills nutritional gaps.",
            "Essential fatty acids for heart health, brain function, and reducing inflammation. Supports cardiovascular and cognitive health.",
            "Powerful antioxidant that supports immune system, collagen production, and wound healing. Enhances iron absorption.",
            "Essential mineral for immune function, wound healing, and cell growth. Important for taste and smell senses.",
            "Essential mineral for muscle and nerve function, bone health, and energy production. Helps with muscle cramps and sleep."
        ],
        dosages: [
            "1000-2000IU once daily with food. Higher doses may be needed for deficiency.",
            "500-1000mcg once daily. Can be taken with or without food. Sublingual forms available.",
            "500-1000mg 1-2 times daily with meals. Take with vitamin D for better absorption.",
            "200mg once daily on empty stomach with vitamin C. May cause constipation.",
            "400-800mcg daily for general use. 5mg for therapeutic purposes. Take with food.",
            "One tablet daily with food. Contains balanced mix of essential vitamins and minerals.",
            "1000-2000mg once or twice daily with meals. Contains EPA and DHA fatty acids.",
            "500-1000mg once or twice daily. Can be taken with or without food. Water-soluble.",
            "8-11mg daily for men, 8mg daily for women. Higher doses for therapeutic use.",
            "200-400mg once or twice daily. Can cause loose stools at higher doses."
        ],
        manufacturers: [
            "HealthCare Solutions Inc.",
            "PharmaCare Bangladesh",
            "Global Med Corp",
            "ACME Pharmaceuticals Ltd.",
            "BioMed Pharmaceuticals",
            "MediTech Industries",
            "Trusted Pharma Ltd.",
            "Quality Med Corp"
        ],
        sideEffects: [
            "Generally safe. Very high doses may cause hypercalcemia. Take as directed.",
            "Generally well-tolerated. Rare allergic reactions. Water-soluble, excess is excreted.",
            "Constipation, gas, bloating. Take with plenty of water. May interfere with iron absorption.",
            "Constipation, stomach upset, dark stools. Take with food if stomach upset occurs.",
            "Generally safe. High doses may mask B12 deficiency. Well-tolerated.",
            "Generally safe. May cause mild stomach upset. Take with food.",
            "Fishy aftertaste, mild stomach upset. Take with meals. Generally well-tolerated.",
            "Generally safe. High doses may cause diarrhea. Water-soluble, excess is excreted.",
            "Nausea, stomach upset, metallic taste. Take with food to reduce side effects.",
            "Diarrhea, stomach upset at higher doses. Start with lower dose and increase gradually."
        ],
        priceRange: { min: 2.0, max: 15.0 },
        stockRange: { min: 200, max: 1000 },
        requiresPrescription: false
    }
};
/**
 * Generates a random integer between min and max (inclusive)
 */
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
/**
 * Generates a random float between min and max (inclusive)
 */
function randomFloat(min, max) {
    return parseFloat((Math.random() * (max - min) + min).toFixed(2));
}
/**
 * Picks a random element from an array
 */
function randomElement(array) {
    return array[Math.floor(Math.random() * array.length)];
}
/**
 * Generates a single medicine for the given category
 */
function generateMedicine(category) {
    const template = categoryTemplates[category];
    if (!template) {
        throw new Error(`Unknown category: ${category}`);
    }
    const name = randomElement(template.names);
    const description = randomElement(template.descriptions);
    const dosage = randomElement(template.dosages);
    const manufacturer = randomElement(template.manufacturers);
    const sideEffects = randomElement(template.sideEffects);
    const price = randomFloat(template.priceRange.min, template.priceRange.max);
    const stock = randomInt(template.stockRange.min, template.stockRange.max);
    return {
        name,
        category,
        description,
        dosage,
        manufacturer,
        sideEffects,
        price,
        stock,
        imageUrl: "", // Can be set to actual image URLs if available
        requiresPrescription: template.requiresPrescription
    };
}
/**
 * Generates multiple medicines for a category
 */
function generateMedicinesForCategory(category, count = 5) {
    const medicines = [];
    const template = categoryTemplates[category];
    // Ensure we don't generate more than available templates
    const maxCount = Math.min(count, template.names.length);
    // Generate unique medicines by using different combinations
    const usedIndices = new Set();
    for (let i = 0; i < maxCount; i++) {
        let nameIndex;
        do {
            nameIndex = Math.floor(Math.random() * template.names.length);
        } while (usedIndices.has(nameIndex) && usedIndices.size < template.names.length);
        usedIndices.add(nameIndex);
        const medicine = {
            name: template.names[nameIndex],
            category,
            description: randomElement(template.descriptions),
            dosage: randomElement(template.dosages),
            manufacturer: randomElement(template.manufacturers),
            sideEffects: randomElement(template.sideEffects),
            price: randomFloat(template.priceRange.min, template.priceRange.max),
            stock: randomInt(template.stockRange.min, template.stockRange.max),
            imageUrl: "",
            requiresPrescription: template.requiresPrescription
        };
        medicines.push(medicine);
    }
    // If more medicines needed, generate with variations
    while (medicines.length < count) {
        medicines.push(generateMedicine(category));
    }
    return medicines;
}
/**
 * Generates medicines for multiple categories
 */
function generateMedicinesForCategories(categories, countPerCategory = 5) {
    const allMedicines = [];
    for (const category of categories) {
        const medicines = generateMedicinesForCategory(category, countPerCategory);
        allMedicines.push(...medicines);
    }
    return allMedicines;
}
/**
 * Gets all available categories
 */
function getAvailableCategories() {
    return Object.keys(categoryTemplates);
}
