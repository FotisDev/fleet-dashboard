import { graphql } from "../gql";
import { useQuery } from "@apollo/client/react";
import { StateBadge } from "./StateBadge";
import { formatEnum, formatUtilization } from "../utils/format";
import type { AssetState, AssetType } from "../gql/graphql";
import { Link, useLocation } from "react-router";

type AssetTableProps = {
  state: AssetState | "";
  type: AssetType | "";
};

const GET_ASSETS = graphql(`
  query GetAssets($state: AssetState, $type: AssetType) {
    assets(state: $state, type: $type) {
      id
      name
      type
      state
      utilization
      site {
        name
      }
    }
  }
`);

export function AssetTable({ state, type }: AssetTableProps) {
  const { data, loading, error } = useQuery(GET_ASSETS, {
    variables: {
      state: state || undefined,
      type: type || undefined,
    },
  });

  const location = useLocation();

  if (loading) return <p>Loading...</p>;

  if (error) return <p>Error: {error.message}</p>;

  if (!data) return null;

  if (data.assets.length === 0) {
    return <p className="">No assets match these filters.</p>;
  }

  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>State</th>
          <th>Type</th>
          <th>Utilization</th>
          <th>Site</th>
        </tr>
      </thead>
      <tbody>
        {data.assets.map((asset) => (
          <tr key={asset.id}>
            <td>
              <Link
                to={`/assets/${asset.id}`}
                state={{ search: location.search }}
              >
                {asset.name}
              </Link>
            </td>
            <td>
              <StateBadge state={asset.state} />
            </td>
            <td>{formatEnum(asset.type)}</td>
            <td>{formatUtilization(asset.utilization)}</td>
            <td>{asset.site.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
