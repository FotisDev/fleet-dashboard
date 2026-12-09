import { GraphQLError } from "graphql";
import {
  type Asset,
  assets,
  type AssetState,
  type AssetType,
  type Site,
  sites,
} from "./data.js";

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
    sites: () => sites,
  },
  Asset: {
    site: (parent: Asset) => {
      return sites.find((site) => site.id === parent.siteId);
    },
  },

  Site: {
    assets: (parent: Site) => {
      return assets.filter((asset) => asset.siteId === parent.id);
    },
  },
  Mutation: {
    markServiced: (_: unknown, args: { id: string }) => {
      const asset = assets.find((asset) => asset.id === args.id);
      if (!asset) return null;
      if (asset.state !== "SERVICE_DUE") {
        throw new GraphQLError(
          `Cannot mark as serviced: asset is ${asset.state}`,
          {
            extensions: { code: "BAD_USER_INPUT" },
          },
        );
      }
      asset.state = "WORKING";
      return asset;
    },
  },
};
