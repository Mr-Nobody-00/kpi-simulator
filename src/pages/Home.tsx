import { theme } from "../styles/theme";
import ExampleCard from "../components/ExampleCard";
import UploadCard from "../components/UploadCard";

export default function Home() {
  return (
    <div
      style={{
        padding: "80px 40px 60px",
      }}
    >
      {/* Hero Section */}
      <div style={{ textAlign: "center" }}>
        <h1
          style={{
            fontSize: "48px",
            fontWeight: 700,
            marginBottom: "16px",
          }}
        >
          KPI Simulator
        </h1>

        <p
          style={{
            fontSize: "18px",
            color: theme.textMuted,
            maxWidth: "720px",
            margin: "0 auto",
          }}
        >
          Upload MF4 measurement files to visualize and analyze vehicle KPIs
        </p>
      </div>

      {/* Upload Card */}
      <UploadCard />

      {/* Example KPI Section */}
      <div
        style={{
          marginTop: "80px",
          maxWidth: "1100px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        <h2
          style={{
            fontSize: "24px",
            marginBottom: "20px",
          }}
        >
          Example KPI Visualizations
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
          <ExampleCard
            tag="Speed"
            title="Vehicle Speed vs Time"
            description="Visualize acceleration, cruising, and braking behavior across the drive."
          />

          <ExampleCard
            tag="Dynamics"
            title="Longitudinal Acceleration"
            description="Identify harsh acceleration and braking events affecting comfort and safety."
          />

          <ExampleCard
            tag="Control"
            title="Steering Angle"
            description="Analyze lane changes and steering stability over time."
          />
        </div>
      </div>
    </div>
  );
}
