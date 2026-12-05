import { gql, type TypedDocumentNode } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import { StateBadge } from "./StateBadge";
import { formatEnum, formatUtilization } from "../utils/format";

type GetAssetsData = {
  assets: {
    id: string;
    name: string;
    type: string;
    state: string;
    utilization: number;
    site: {
      name: string;
    };
  }[];
};

const GET_ASSETS: TypedDocumentNode<GetAssetsData> = gql`
  query GetAssets {
    assets {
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
`;

export function AssetList() {
  const { data, loading, error } = useQuery(GET_ASSETS);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>Error: {error.message}</p>;

  if (!data) return null;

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
            <td>{asset.name}</td>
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
