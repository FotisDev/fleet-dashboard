import { Route, Routes } from "react-router";
import { AssetList } from "./components/AssetList";
import { AssetDetails } from "./components/AssetDetails";
import { BackToAssetsLink } from "./components/BackToAssetsLink";

function App() {
  return (
    <>
      <h1>Fleet Dashboard</h1>
      <Routes>
        <Route path="/" element={<AssetList />} />
        <Route
          path="/assets/:id"
          element={
            <>
              <BackToAssetsLink/>
              <AssetDetails />
            </>
          }
        />
      </Routes>
    </>
  );
}

export default App;
