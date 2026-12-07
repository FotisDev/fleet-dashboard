import { Link, useParams } from "react-router";
import { graphql } from "../gql";
import { useQuery } from "@apollo/client/react";
import { StateBadge } from "./StateBadge";
import { formatEnum, formatHours, formatUtilization } from "../utils/format";

const GET_ASSET = graphql(`
  query GetAsset($id: ID!) {
    asset(id: $id) {
      id
      name
      type
      state
      operatingHours
      utilization
      serialNumber
      location {
        lat
        lng
      }
      site {
        name
        city
      }
    }
  }
`);
export function AssetDetails() {
  const { id } = useParams();
  const { data, loading, error } = useQuery(GET_ASSET, {
    variables: { id: id ?? "" },
    skip: !id,
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data?.asset) return <p>Asset not found.</p>;

  const asset = data.asset;

  return (
    <>
      <h2>{asset.name.trim()}</h2>
      <StateBadge state={asset.state} />
      <dl className="details">
        <dt>Type</dt>
        <dd>{formatEnum(asset.type)}</dd>

        <dt>Utilization</dt>
        <dd>{formatUtilization(asset.utilization)}</dd>

        <dt>Operating Hours</dt>
        <dd>{formatHours(asset.operatingHours)}</dd>

        <dt>Serial Number</dt>
        <dd>{asset.serialNumber ?? "-"}</dd>

        <dt>Location</dt>
        <dd>
          {asset.location.lat}, {asset.location.lng}
        </dd>

        <dt>Site</dt>
        <dd>
          {asset.site.name}, {asset.site.city}
        </dd>
      </dl>
    </>
  );
}
