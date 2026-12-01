import { assets } from "./data.js";

export const resolvers = {
  Query: {
    assets: () => assets,
  },
};
