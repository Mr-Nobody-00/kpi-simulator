import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Plot from "./pages/Plot";
import { theme } from "./styles/theme";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: theme.background,
        color: theme.textPrimary,
      }}
    >
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/plot" element={<Plot />} />
      </Routes>
    </div>
  );
}
