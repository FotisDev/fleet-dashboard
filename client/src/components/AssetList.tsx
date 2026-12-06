import { formatEnum } from "../utils/format";
import type { AssetState, AssetType } from "../gql/graphql";
import { AssetTable } from "./AssetTable";
import { useSearchParams } from "react-router";

const ASSET_STATES: AssetState[] = [
  "IDLE",
  "MAINTENANCE",
  "SERVICE_DUE",
  "STOPPED",
  "WORKING",
];

const ASSET_TYPES: AssetType[] = [
  "BULLDOZER",
  "CRANE",
  "DUMP_TRUCK",
  "EXCAVATOR",
  "GENERATOR",
  "LIFT",
];

export function AssetList() {

  const [searchParams, setSearchParams] = useSearchParams();

  const stateParam = searchParams.get("state");
  const stateFilter: AssetState | "" = ASSET_STATES.find((s) => s === stateParam) ?? "";
  const typeParam = searchParams.get("type");
  const typeFilter: AssetType | "" = ASSET_TYPES.find((t) => t === typeParam) ?? "";

  function updateParam(key: string, value: string) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
      return next;
    });
  }

  return (
    <>
      <div className="filters">
        <label>
          State
          <select
            value={stateFilter}
            onChange={(e) => updateParam("state", e.target.value)}
          >
            <option value="">All States</option>
            {ASSET_STATES.map((s) => (
              <option key={s} value={s}>
                {formatEnum(s)}
              </option>
            ))}
          </select>
        </label>
        <label>
          Type
          <select
            value={typeFilter}
            onChange={(e) => updateParam("type", e.target.value)}
          >
            <option value="">All Types</option>
            {ASSET_TYPES.map((type) => (
              <option key={type} value={type}>
                {formatEnum(type)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <AssetTable state={stateFilter} type={typeFilter} />
    </>
  );
}
