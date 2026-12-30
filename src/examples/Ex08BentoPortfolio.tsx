import * as React from "react";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";
import {
  GridItemCard,
  ResponsiveGridLayout,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import { Box } from "kalki-ui/box";
import { Badge } from "kalki-ui/badge";
import { Tag } from "kalki-ui/tag";
import { Heading } from "kalki-ui/heading";
import { Text } from "kalki-ui/text";
import { Avatar, AvatarFallback } from "kalki-ui/avatar";

const INITIAL_LAYOUTS = {
  lg: [
    { i: "bio", x: 0, y: 0, w: 6, h: 4, minW: 4, minH: 3 },
    { i: "availability", x: 6, y: 0, w: 3, h: 2 },
    { i: "shipped", x: 9, y: 0, w: 3, h: 2 },
    { i: "case-1", x: 6, y: 2, w: 6, h: 4 },
    { i: "stack", x: 0, y: 4, w: 6, h: 2 },
    { i: "quote", x: 0, y: 6, w: 6, h: 2 },
    { i: "case-2", x: 6, y: 6, w: 6, h: 2 },
  ],
  md: [
    { i: "bio", x: 0, y: 0, w: 10, h: 3 },
    { i: "availability", x: 0, y: 3, w: 5, h: 2 },
    { i: "shipped", x: 5, y: 3, w: 5, h: 2 },
    { i: "case-1", x: 0, y: 5, w: 10, h: 4 },
    { i: "stack", x: 0, y: 9, w: 5, h: 2 },
    { i: "quote", x: 5, y: 9, w: 5, h: 2 },
    { i: "case-2", x: 0, y: 11, w: 10, h: 2 },
  ],
  sm: [
    { i: "bio", x: 0, y: 0, w: 6, h: 4 },
    { i: "availability", x: 0, y: 4, w: 3, h: 2 },
    { i: "shipped", x: 3, y: 4, w: 3, h: 2 },
    { i: "case-1", x: 0, y: 6, w: 6, h: 4 },
    { i: "stack", x: 0, y: 10, w: 6, h: 2 },
    { i: "quote", x: 0, y: 12, w: 6, h: 2 },
    { i: "case-2", x: 0, y: 14, w: 6, h: 2 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 10, sm: 6 };

export const Ex08BentoPortfolio: React.FC = () => {
  const grid = useGridLayout({
    initialLayouts: INITIAL_LAYOUTS,
    breakpoints: BREAKPOINTS,
    cols: COLS,
    defaultBreakpoint: "lg",
  });

  return (
    <ResponsiveGridLayout
      layouts={grid.layouts}
      breakpoints={BREAKPOINTS}
      cols={COLS}
      rowHeight={62}
      margin={[14, 14]}
      containerPadding={[0, 0]}
      onBreakpointChange={grid.onBreakpointChange}
      onLayoutChange={grid.onLayoutChange}
      aria-label="Interactive Bento Portfolio"
    >
      <div key="bio">
        <GridItemCard hideHeader style={{ background: "linear-gradient(145deg, var(--docs-surface) 0%, var(--docs-accent-soft) 100%)" }}>
          <Box style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", padding: 8 }}>
            <Box style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Avatar size="lg">
                <AvatarFallback>KS</AvatarFallback>
              </Avatar>
              <Box>
                <Heading as="h2" style={{ margin: 0, fontSize: "1.35rem", letterSpacing: "-0.02em" }}>
                  Kalki Studio
                </Heading>
                <Text style={{ margin: 0, fontSize: "0.82rem", color: "var(--docs-text-muted)", display: "flex", alignItems: "center", gap: 4 }}>
                  <MapPin size={12} aria-hidden="true" /> Design Engineering Collective
                </Text>
              </Box>
            </Box>
            <Text style={{ margin: 0, fontSize: "0.95rem", lineHeight: 1.55, color: "var(--docs-text-secondary)" }}>
              We craft tactile, macOS-inspired design systems, accessible React libraries, and ultra-responsive workspaces. Drag or resize any tile to rearrange this bento.
            </Text>
          </Box>
        </GridItemCard>
      </div>

      <div key="availability">
        <GridItemCard hideHeader>
          <Box style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 6, height: "100%" }}>
            <Badge size="sm" variant="success" pill style={{ width: "fit-content" }}>● Available Q1</Badge>
            <Text style={{ margin: 0, fontWeight: 600, fontSize: "0.9rem" }}>Open for 2 partners</Text>
          </Box>
        </GridItemCard>
      </div>

      <div key="shipped">
        <GridItemCard hideHeader>
          <Box style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 4, height: "100%" }}>
            <span className="docs-kpi-value">50+</span>
            <Text style={{ margin: 0, fontSize: "0.78rem", color: "var(--docs-text-muted)" }}>UI Components Shipped</Text>
          </Box>
        </GridItemCard>
      </div>

      <div key="case-1">
        <GridItemCard hideHeader style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)", color: "#f8fafc" }}>
          <Box style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", padding: 8 }}>
            <Box style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Badge size="sm" variant="info" pill>Featured Case Study</Badge>
              <ArrowUpRight size={18} color="#93c5fd" aria-hidden="true" />
            </Box>
            <Box>
              <Heading as="h3" style={{ margin: 0, color: "#fff", fontSize: "1.4rem" }}>
                Kalki UI v3 Design System
              </Heading>
              <Text style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.78)", fontSize: "0.86rem" }}>
                Zero-conflict scoped CSS, native dialog overlays, optical typography, and 50 tree-shakeable entry points.
              </Text>
            </Box>
          </Box>
        </GridItemCard>
      </div>

      <div key="stack">
        <GridItemCard hideHeader>
          <Box style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 8, height: "100%" }}>
            <Text style={{ margin: 0, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--docs-text-muted)" }}>
              Core Stack
            </Text>
            <Box style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {["React 19", "TypeScript", "Kalki UI", "CSS Grid", "WCAG AA"].map((t) => (
                <Tag key={t} size="sm" variant="primary">{t}</Tag>
              ))}
            </Box>
          </Box>
        </GridItemCard>
      </div>

      <div key="quote">
        <GridItemCard hideHeader>
          <Box style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 6, height: "100%" }}>
            <Sparkles size={15} color="var(--docs-accent)" aria-hidden="true" />
            <Text style={{ margin: 0, fontSize: "0.86rem", fontStyle: "italic", color: "var(--docs-text-secondary)" }}>
              “Replacing our legacy grid cut interaction latency in half while doubling polish.”
            </Text>
          </Box>
        </GridItemCard>
      </div>

      <div key="case-2">
        <GridItemCard hideHeader>
          <Box style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "100%", padding: "0 6px" }}>
            <Box>
              <Text style={{ margin: 0, fontWeight: 700, fontSize: "0.95rem" }}>Flexible Layout Engine</Text>
              <Text style={{ margin: 0, fontSize: "0.8rem", color: "var(--docs-text-muted)" }}>Accessible drag, 8-handle resize &amp; undo history</Text>
            </Box>
            <Badge variant="primary" pill>New</Badge>
          </Box>
        </GridItemCard>
      </div>
    </ResponsiveGridLayout>
  );
};
