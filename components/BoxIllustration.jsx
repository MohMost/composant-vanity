"use client";

import { useState } from "react";

// Vercel triangle logo (monochrome)
function VercelLogo({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <polygon points="7,1 13,13 1,13" fill="currentColor" />
    </svg>
  );
}

function TestimonialCard({ visible }) {
  return (
    <div
      style={{
        background: "var(--color-background-primary, #fff)",
        border: "0.5px solid var(--color-border-tertiary, #e5e7eb)",
        borderRadius: 10,
        padding: "8px 10px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) rotate(-1deg)" : "translateY(20px) rotate(0deg)",
        transition: "opacity 0.4s 0.05s, transform 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.05s",
        boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
        pointerEvents: "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
        {/* Avatar */}
        <div
          style={{
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: "#e5e7eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 9,
            fontWeight: 600,
            color: "#555",
            flexShrink: 0,
          }}
        >
          S
        </div>
        <div>
          <div style={{ fontWeight: 500, fontSize: 11 }}>Shadcn</div>
          <div style={{ fontSize: 10, color: "#6b7280" }}>Shadcn UI</div>
        </div>
      </div>
      <div style={{ fontSize: 10, color: "var(--color-text-primary)", lineHeight: 1.4 }}>
        "This looks absolutely stunning!"
      </div>
    </div>
  );
}

function DeployCard({ visible }) {
  return (
    <div
      style={{
        background: "var(--color-background-primary, #fff)",
        border: "0.5px solid var(--color-border-tertiary, #e5e7eb)",
        borderRadius: 10,
        padding: "8px 10px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0) rotate(1.5deg)" : "translateY(20px) rotate(0deg)",
        transition: "opacity 0.4s 0.12s, transform 0.5s cubic-bezier(0.34,1.56,0.64,1) 0.12s",
        boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
        pointerEvents: "none",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {/* Status dot */}
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            background: "#22c55e",
            flexShrink: 0,
          }}
        />
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 500, fontSize: 11 }}>Build successful</div>
          <div style={{ fontSize: 10, color: "#6b7280", marginTop: 2 }}>
            Powered by Vercel — deploy and ship.
          </div>
        </div>
        <div style={{ color: "var(--color-text-primary)", marginLeft: "auto", flexShrink: 0 }}>
          <VercelLogo size={12} />
        </div>
      </div>
    </div>
  );
}

export default function BoxIllustration() {
  const [hovered, setHovered] = useState(false);

  const BOX_COLOR      = "#f5e6c8";
  const BOX_STRIPE     = "#e8c882";
  const BOX_BORDER     = "#d4b896";
  const BOX_BACK       = "#f0d9aa";
  const BOX_FLAP       = "#e8cf9c";

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        width: 240,
        height: 240,
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        cursor: "pointer",
        userSelect: "none",
      }}
    >
      {/* Pop-out cards */}
      <div
        style={{
          position: "absolute",
          bottom: 155,
          left: "50%",
          transform: "translateX(-50%)",
          width: 180,
          display: "flex",
          flexDirection: "column",
          gap: 6,
          zIndex: 10,
        }}
      >
        <TestimonialCard visible={hovered} />
        <DeployCard visible={hovered} />
      </div>

      {/* Box */}
      <div style={{ position: "relative", width: 160, height: 130, perspective: 600 }}>
        {/* Left flap */}
        <div
          style={{
            position: "absolute",
            bottom: 106,
            left: -24,
            width: 28,
            height: 38,
            background: BOX_FLAP,
            border: `1.5px solid ${BOX_BORDER}`,
            borderRadius: 3,
            transformOrigin: "right center",
            transition: "transform 0.4s cubic-bezier(0.34,1.2,0.64,1)",
            transform: hovered ? "rotateY(-40deg)" : "rotateY(0deg)",
          }}
        />
        {/* Right flap */}
        <div
          style={{
            position: "absolute",
            bottom: 106,
            right: -24,
            width: 28,
            height: 38,
            background: BOX_FLAP,
            border: `1.5px solid ${BOX_BORDER}`,
            borderRadius: 3,
            transformOrigin: "left center",
            transition: "transform 0.4s cubic-bezier(0.34,1.2,0.64,1)",
            transform: hovered ? "rotateY(40deg)" : "rotateY(0deg)",
          }}
        />
        {/* Back lid */}
        <div
          style={{
            position: "absolute",
            bottom: 106,
            left: -4,
            right: -4,
            height: 48,
            background: BOX_BACK,
            border: `1.5px solid ${BOX_BORDER}`,
            borderRadius: 4,
            transformOrigin: "bottom center",
            transition: "transform 0.4s cubic-bezier(0.34,1.2,0.64,1)",
            transform: hovered ? "rotateX(-55deg)" : "rotateX(0deg)",
            zIndex: 2,
          }}
        />
        {/* Front lid */}
        <div
          style={{
            position: "absolute",
            bottom: 106,
            left: -4,
            right: -4,
            height: 40,
            background: BOX_COLOR,
            border: `1.5px solid ${BOX_BORDER}`,
            borderRadius: 4,
            transformOrigin: "top center",
            transition: "transform 0.4s cubic-bezier(0.34,1.2,0.64,1)",
            transform: hovered ? "rotateX(15deg)" : "rotateX(0deg)",
            zIndex: 3,
          }}
        />
        {/* Box front face */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 110,
            background: BOX_COLOR,
            border: `1.5px solid ${BOX_BORDER}`,
            borderRadius: 4,
            zIndex: 4,
          }}
        >
          {/* Stripe */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 36,
              background: BOX_STRIPE,
              borderRadius: "4px 4px 0 0",
              borderBottom: `1.5px solid ${BOX_BORDER}`,
            }}
          />
          {/* Tape lines */}
          <div
            style={{
              position: "absolute",
              top: 44,
              left: 0,
              right: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
          >
            <div style={{ width: 60, height: 4, background: BOX_BORDER, borderRadius: 2 }} />
            <div style={{ width: 40, height: 4, background: BOX_BORDER, borderRadius: 2, opacity: 0.6 }} />
          </div>
        </div>
      </div>
    </div>
  );
}
