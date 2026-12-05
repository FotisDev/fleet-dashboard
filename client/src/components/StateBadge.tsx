import { formatEnum } from "../utils/format";

type StateBadgeProps = {
  state: string;
};

export function StateBadge({ state }: StateBadgeProps) {
  return <span className={`badge badge--${state.toLowerCase()}`}>{formatEnum(state)}</span>;
}
