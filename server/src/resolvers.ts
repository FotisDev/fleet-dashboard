import { assets, type AssetState, type AssetType } from "./data.js";

export const resolvers = {
  Query: {
    assets: (
      _: unknown,
      args: { state?: AssetState | null; type?: AssetType | null },
    ) => {
      let result = assets;

      if (args.state) {
        result = result.filter((asset) => asset.state === args.state);
      }

      if (args.type) {
        result = result.filter((asset) => asset.type === args.type);
      }

      return result;
    },
    asset: (_: unknown, args: { id: string }) => {
      return assets.find((asset) => asset.id === args.id);
    },
  },
};
