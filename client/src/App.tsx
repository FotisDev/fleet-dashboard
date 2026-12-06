import { Route, Routes } from "react-router";
import { AssetList } from "./components/AssetList";

function App() {
  return (
    <>
      <h1>Fleet Dashboard</h1>
      <Routes>
        <Route path="/" element={<AssetList />} />
      </Routes>
    </>
  );
}

export default App;
