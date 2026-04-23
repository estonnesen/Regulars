interface VinylProps {
  size?: number;
  rings?: number;
  label?: string;
  sub?: string;
  accent?: string;
}

export function Vinyl({ size = 88, rings = 2, label = "", sub = "", accent = "#ef6c4f" }: VinylProps) {
  const grooves = [0.95, 0.82, 0.7, 0.58, 0.46, 0.34];
  return (
    <div style={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: `radial-gradient(circle at center, ${accent} 0 ${size * 0.16}px, #3a2a20 ${size * 0.16}px 100%)`,
          boxShadow: "0 1px 2px rgba(0,0,0,0.15), inset 0 0 0 1px rgba(0,0,0,0.3)",
          position: "relative",
        }}
      >
        {grooves.map((r, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              inset: `${(1 - r) * 50}%`,
              borderRadius: "50%",
              border: `0.5px solid rgba(255,255,255,${i < rings ? 0.35 : 0.08})`,
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            inset: `${size * 0.32}px`,
            borderRadius: "50%",
            background: accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            color: "#fff",
            fontFamily: "var(--font-monoton)",
            fontSize: size * 0.11,
            textAlign: "center",
            lineHeight: 1,
          }}
        >
          <div>{label}</div>
          {sub && (
            <div style={{ fontSize: size * 0.08, fontFamily: "var(--font-geist-sans), sans-serif", opacity: 0.9, marginTop: 2 }}>
              {sub}
            </div>
          )}
        </div>
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: 3,
            height: 3,
            borderRadius: "50%",
            background: "#3a2a20",
            transform: "translate(-50%,-50%)",
          }}
        />
      </div>
    </div>
  );
}
