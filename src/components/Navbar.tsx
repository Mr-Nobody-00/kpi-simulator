import { theme } from "../styles/theme";

export default function Navbar() {
  return (
    <div
      style={{
        height: "64px",
        display: "flex",
        alignItems: "center",
        padding: "0 40px",
        borderBottom: `1px solid ${theme.border}`,
        backgroundColor: "#000000",
      }}
    >
      <span
        style={{
          fontSize: "20px",
          fontWeight: 700,
          letterSpacing: "0.5px",
        }}
      >
        KPI Simulator
      </span>
    </div>
  );
}
