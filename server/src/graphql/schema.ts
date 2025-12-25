import { buildSchema } from "graphql";
import { Medicine } from "../models/Medicine";

export const schema = buildSchema(`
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

export const rootValue = {
  medicines: async ({ search }: { search?: string }) => {
    const query: any = {};

    if (search) {
      query.$text = { $search: search };
    }

    const medicines = await Medicine.find(query);

    // ✅ Correct mapping: MongoDB _id → GraphQL id
    return medicines.map((med) => ({
      ...med.toObject(),
      id: med._id.toString()
    }));
  }
};
