import { Link, useLocation } from "react-router";

export function BackToAssetsLink() {
  const location = useLocation();

  return (
    <>
      <Link className="back-link" to={`/${location.state?.search ?? ""}`}>← Back to assets</Link>
    </>
  );
}
