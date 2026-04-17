import { Navigate, Route, Routes } from "react-router-dom";

import ProductPage from "./routes/ProductPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/product" replace />} />
      <Route path="/product" element={<ProductPage />} />
    </Routes>
  );
}

export default App;
