import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { theme } from "../styles/theme";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

interface UploadResponse {
  filename: string;
  signals: string[];
}

interface SignalResponse {
  signal: string;
  time: number[];
  values: number[];
}

export default function Plot() {
  const navigate = useNavigate();
  const location = useLocation();
  const uploadData = location.state as UploadResponse | null;

  const [selectedSignal, setSelectedSignal] = useState<string>("");
  const [signalData, setSignalData] = useState<SignalResponse | null>(null);

  useEffect(() => {
    if (uploadData?.signals?.length) {
      setSelectedSignal(uploadData.signals[0]);
    }
  }, [uploadData]);

  useEffect(() => {
    if (!selectedSignal) return;

    const fetchSignal = async () => {
      const formData = new FormData();
      formData.append("signal_name", selectedSignal);

      const res = await fetch("http://127.0.0.1:8000/get-signal", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setSignalData(data);
    };

    fetchSignal();
  }, [selectedSignal]);

  if (!uploadData) {
    return <div style={{ padding: "40px" }}>No data</div>;
  }

  const chartData =
    signalData?.time.map((t, i) => ({
      time: Number(t.toFixed(2)),
      value: signalData.values[i],
    })) || [];

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "100vh",
        backgroundColor: theme.background,
        color: theme.textPrimary,
      }}
    >
      <button
        onClick={() => navigate("/")}
        style={{
          marginBottom: "20px",
          background: "none",
          border: "none",
          color: theme.accent,
          cursor: "pointer",
        }}
      >
        ← Back
      </button>

      <h1>MF4 Signal Visualization</h1>
      <p style={{ color: theme.textMuted }}>{uploadData.filename}</p>

      {/* Signal Selector */}
      <div style={{ margin: "20px 0" }}>
        <label style={{ marginRight: "10px" }}>Select Signal:</label>
        <select
          value={selectedSignal}
          onChange={(e) => setSelectedSignal(e.target.value)}
          style={{
            backgroundColor: "#1a1a1a",
            color: "#fff",
            border: `1px solid ${theme.border}`,
            padding: "8px",
            borderRadius: "6px",
          }}
        >
          {uploadData.signals.map((sig) => (
            <option key={sig} value={sig}>
              {sig}
            </option>
          ))}
        </select>
      </div>

      {/* Chart */}
      <div
        style={{
          height: "420px",
          backgroundColor: theme.cardBg,
          border: `1px solid ${theme.border}`,
          borderRadius: "12px",
          padding: "20px",
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid stroke="rgba(255,255,255,0.05)" />
            <XAxis tick={{ fill: theme.textMuted }} dataKey="time" />
            <YAxis tick={{ fill: theme.textMuted }} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="value"
              stroke={theme.accent}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
