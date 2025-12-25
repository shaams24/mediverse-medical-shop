"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rootValue = exports.schema = void 0;
const graphql_1 = require("graphql");
const Medicine_1 = require("../models/Medicine");
exports.schema = (0, graphql_1.buildSchema)(`
  type Medicine {
    id: ID!
    name: String!
    category: String!
    description: String!
    dosage: String!
    manufacturer: String!
    sideEffects: String
    price: Float!
    stock: Int!
    imageUrl: String
    requiresPrescription: Boolean!
  }

  type Query {
    medicines(search: String): [Medicine!]!
  }
`);
exports.rootValue = {
    medicines: async ({ search }) => {
        const query = {};
        if (search) {
            query.$text = { $search: search };
        }
        const medicines = await Medicine_1.Medicine.find(query);
        // ✅ Correct mapping: MongoDB _id → GraphQL id
        return medicines.map((med) => ({
            ...med.toObject(),
            id: med._id.toString()
        }));
    }
};
