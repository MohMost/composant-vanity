/**
 * Aceternity Illustrations — React components
 *
 * Five illustration components recreated from the Aceternity UI descriptions.
 * Each file is self-contained with zero external dependencies beyond React.
 *
 * Files:
 *   CollaborativeCursors.jsx      — animated multiplayer cursors over an app screen mockup
 *   UptimeStatusIllustration.jsx  — interactive 45-day uptime bar chart; header updates on hover
 *   IPhoneIllustration.jsx        — iPhone mockup with Dynamic Island animation
 *   MacBookWithIcons.jsx          — MacBook half-open idle, screen turns on when hovered
 *   BoxIllustration.jsx           — 3D box with popout cards on hover
 *
 * Usage (individual):
 *   import CollaborativeCursors from "./CollaborativeCursors";
 *   <CollaborativeCursors />
 *
 * Usage (showcase):
 *   import IllustrationsShowcase from "./index";
 *   <IllustrationsShowcase />
 */

"use client";

import CollaborativeCursors      from "./CollaborativeCursors";
import UptimeStatusIllustration  from "./UptimeStatusIllustration";
import IPhoneIllustration        from "./IPhoneIllustration";
import MacBookWithIcons          from "./MacBookWithIcons";
import BoxIllustration           from "./BoxIllustration";

const SECTIONS = [
  { label: "1 — Collaborative Cursors",       Component: CollaborativeCursors },
  { label: "2 — Uptime Status Illustration",  Component: UptimeStatusIllustration },
  { label: "3 — iPhone Illustration",         Component: IPhoneIllustration },
  { label: "4 — MacBook With Floating Icons", Component: MacBookWithIcons },
  { label: "5 — Box Illustration",            Component: BoxIllustration },
];

export default function IllustrationsShowcase() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 48, padding: "32px 0" }}>
      {SECTIONS.map(({ label, Component }) => (
        <div key={label}>
          <p
            style={{
              fontSize: 11,
              fontWeight: 500,
              color: "#9ca3af",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            {label}
          </p>
          <div
            style={{
              background: "#f9fafb",
              border: "0.5px solid #e5e7eb",
              borderRadius: 12,
              padding: 32,
              /* ── centred ── */
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 280,
            }}
          >
            <Component />
          </div>
        </div>
      ))}
    </div>
  );
}

export {
  CollaborativeCursors,
  UptimeStatusIllustration,
  IPhoneIllustration,
  MacBookWithIcons,
  BoxIllustration,
};
