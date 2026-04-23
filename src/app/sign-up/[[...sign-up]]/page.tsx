import { SignUp } from "@clerk/nextjs";
import { Vinyl } from "@/components/Vinyl";

export default function SignUpPage() {
  return (
    <main
      className="flex flex-1 flex-col items-center px-6 py-10"
      style={{ background: "#fff4e6" }}
    >
      {/* REGULARS chip */}
      <div
        style={{
          display: "inline-block",
          fontFamily: "var(--font-monoton)",
          fontSize: 11,
          letterSpacing: 2,
          color: "#ef6c4f",
          border: "1px solid #ef6c4f",
          borderRadius: 2,
          padding: "3px 8px",
          boxShadow: "1px 1px 0 #ef6c4f",
          marginBottom: 16,
        }}
      >
        REGULARS
      </div>

      {/* Headline */}
      <div
        style={{
          fontFamily: "var(--font-monoton)",
          fontSize: 34,
          lineHeight: 0.95,
          color: "#ef6c4f",
          textAlign: "center",
          marginBottom: 8,
        }}
      >
        BECOME
        <br />A REGULAR
      </div>

      {/* Handwritten annotation */}
      <div
        style={{
          fontFamily: "var(--font-caveat)",
          fontSize: 17,
          color: "#6fbfc4",
          marginBottom: 20,
          textAlign: "center",
        }}
      >
        Track your favorite spots, earn your name on the wall.
      </div>

      {/* Vinyl records */}
      <div style={{ display: "flex", gap: 14, marginBottom: 28 }}>
        <Vinyl size={74} rings={3} label="Joe's" sub="DINER" accent="#ef6c4f" />
        <Vinyl size={74} rings={1} label="Mel's" sub="CAFÉ" accent="#6fbfc4" />
        <Vinyl size={74} rings={2} label="Pat's" sub="GRILL" accent="#ef6c4f" />
      </div>

      {/* Clerk sign-up */}
      <SignUp
        appearance={{
          variables: {
            colorPrimary: "#ef6c4f",
            colorBackground: "#fffaf0",
            colorInputBackground: "#fff4e6",
            colorText: "#3a2a20",
            colorTextSecondary: "#a89080",
            colorInputText: "#3a2a20",
            borderRadius: "8px",
          },
          elements: {
            card: {
              boxShadow: "none",
              border: "1.5px solid #e7d9c8",
              background: "#fffaf0",
            },
            formButtonPrimary: {
              background: "#ef6c4f",
              boxShadow: "2px 2px 0 #3a2a20",
              borderRadius: "24px",
            },
          },
        }}
      />

      {/* Checkerboard footer */}
      <div
        style={{
          width: "100%",
          maxWidth: 400,
          height: 12,
          marginTop: 32,
          background:
            "repeating-conic-gradient(#ef6c4f 0 90deg, #fff4e6 90deg 180deg) 0 0 / 12px 12px",
        }}
      />
    </main>
  );
}
