import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { theme } from "../styles/theme";

export default function UploadCard() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleGenerate = async () => {
    const file = fileInputRef.current?.files?.[0];

    if (!file) {
      alert("Please upload an MF4 file first");
      return;
    }

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch("http://127.0.0.1:8000/upload-mf4", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      navigate("/plot", {
        state: data,
      });
    } catch (err) {
      alert("Failed to upload MF4 file");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        marginTop: "40px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: "420px",
          padding: "28px",
          backgroundColor: theme.cardBg,
          border: `1px solid ${theme.border}`,
          borderRadius: "12px",
          textAlign: "center",
        }}
      >
        <h3 style={{ marginBottom: "20px", fontWeight: 600 }}>
          Upload MF4 File
        </h3>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".mf4"
          style={{ display: "none" }}
          onChange={(e) =>
            setFileName(e.target.files?.[0]?.name || "")
          }
        />

        {/* Upload button */}
        <button
          onClick={handleUploadClick}
          style={{
            width: "100%",
            padding: "14px 24px",
            backgroundColor: "#1a1a1a",
            color: "#e5e7eb",
            border: "1px dashed rgba(255,255,255,0.15)",
            borderRadius: "10px",
            cursor: "pointer",
            fontSize: "14px",
          }}
        >
          {fileName ? "Change File" : "Click to Upload MF4"}
        </button>

        {fileName && (
          <p
            style={{
              marginTop: "12px",
              fontSize: "13px",
              color: theme.textMuted,
            }}
          >
            Selected: {fileName}
          </p>
        )}

        {/* Generate */}
        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{
            marginTop: "22px",
            width: "100%",
            padding: "12px 24px",
            backgroundColor: theme.accent,
            color: "#ffffff",
            border: "none",
            borderRadius: "8px",
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: "15px",
            fontWeight: 500,
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Processing..." : "Generate"}
        </button>
      </div>
    </div>
  );
}
