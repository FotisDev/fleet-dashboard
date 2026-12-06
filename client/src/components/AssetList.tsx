import { formatEnum } from "../utils/format";

import { useState } from "react";
import type { AssetState, AssetType } from "../gql/graphql";
import { AssetTable } from "./AssetTable";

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
  const [stateFilter, setStateFilter] = useState<AssetState | "">("");
  const [typeFilter, setTypeFilter] = useState<AssetType | "">("");

  return (
    <>
      <div className="filters">
        <label>
          State
          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value as AssetState | "")}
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
            onChange={(e) => setTypeFilter(e.target.value as AssetType | "")}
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
