import { theme } from "../styles/theme";

interface ExampleCardProps {
  title: string;
  description: string;
  tag: string;
}

export default function ExampleCard({
  title,
  description,
  tag,
}: ExampleCardProps) {
  return (
    <div
      style={{
        backgroundColor: theme.cardBg,
        border: `1px solid ${theme.border}`,
        borderRadius: "12px",
        padding: "20px",
      }}
    >
      <span
        style={{
          fontSize: "12px",
          color: theme.accent,
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        {tag}
      </span>

      <h4 style={{ marginTop: "10px", marginBottom: "8px" }}>
        {title}
      </h4>

      <p
        style={{
          fontSize: "14px",
          color: theme.textMuted,
          lineHeight: 1.5,
        }}
      >
        {description}
      </p>
    </div>
  );
}
