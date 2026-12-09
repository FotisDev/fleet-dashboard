import { useParams } from "react-router";
import { graphql } from "../gql";
import { useMutation, useQuery } from "@apollo/client/react";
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

const MARK_SERVICED = graphql(`
  mutation MarkServiced($id: ID!) {
    markServiced(id: $id) {
      id
      state
    }
  }
`);
export function AssetDetails() {
  const { id } = useParams();
  const { data, loading, error } = useQuery(GET_ASSET, {
    variables: { id: id ?? "" },
    skip: !id,
  });
  const [markServiced, { loading: marking, error: markError }] =
    useMutation(MARK_SERVICED);
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  if (!data?.asset) return <p>Asset not found.</p>;

  const asset = data.asset;

  async function handleMarkServiced() {
    try {
      await markServiced({
        variables: { id: asset.id },
      });
    } catch {
      //error will be displayed anyway from markError later.
    }
  }

  return (
    <>
      <h2>{asset.name}</h2>
      <StateBadge state={asset.state} />
      {asset.state === "SERVICE_DUE" && (
        <button onClick={handleMarkServiced} className="button" disabled={marking}>
          {marking ? "Saving..." : "Mark as serviced"}
        </button>
      )}
      {markError && <p className="error-text">{markError.message}</p>}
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
