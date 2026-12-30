import * as React from "react";
import { useState } from "react";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import {
  GridItemCard,
  ResponsiveReactGridLayout,
  getBreakpointFromWidth,
  getColsFromBreakpoint,
} from "kalki-ui-flexible-layout";
import type { Layout, ResponsiveLayouts } from "kalki-ui-flexible-layout";
import { Box } from "kalki-ui/box";
import { Badge } from "kalki-ui/badge";
import { Text } from "kalki-ui/text";
import { ToggleGroup, ToggleGroupItem } from "kalki-ui/toggle";

const BREAKPOINTS = { xxl: 1200, xl: 980, lg: 820, md: 640, sm: 460, xs: 0 };
const COLS = { xxl: 12, xl: 12, lg: 10, md: 8, sm: 4, xs: 2 };
const ROW_HEIGHTS = { xxl: 58, xl: 54, lg: 52, md: 50, sm: 48, xs: 44 };
const MARGINS: Record<string, [number, number]> = {
  xxl: [14, 14],
  xl: [12, 12],
  lg: [10, 10],
  md: [10, 10],
  sm: [8, 8],
  xs: [6, 6],
};

const INITIAL: ResponsiveLayouts = {
  lg: [
    { i: "hero", x: 0, y: 0, w: 6, h: 3 },
    { i: "a", x: 6, y: 0, w: 4, h: 3 },
    { i: "b", x: 0, y: 3, w: 3, h: 2 },
    { i: "c", x: 3, y: 3, w: 4, h: 2 },
    { i: "d", x: 7, y: 3, w: 3, h: 2 },
  ],
  md: [
    { i: "hero", x: 0, y: 0, w: 8, h: 3 },
    { i: "a", x: 0, y: 3, w: 4, h: 2 },
    { i: "b", x: 4, y: 3, w: 4, h: 2 },
    { i: "c", x: 0, y: 5, w: 4, h: 2 },
    { i: "d", x: 4, y: 5, w: 4, h: 2 },
  ],
  sm: [
    { i: "hero", x: 0, y: 0, w: 4, h: 2 },
    { i: "a", x: 0, y: 2, w: 2, h: 2 },
    { i: "b", x: 2, y: 2, w: 2, h: 2 },
    { i: "c", x: 0, y: 4, w: 2, h: 2 },
    { i: "d", x: 2, y: 4, w: 2, h: 2 },
  ],
  xs: [
    { i: "hero", x: 0, y: 0, w: 2, h: 2 },
    { i: "a", x: 0, y: 2, w: 2, h: 2 },
    { i: "b", x: 0, y: 4, w: 2, h: 2 },
    { i: "c", x: 0, y: 6, w: 2, h: 2 },
    { i: "d", x: 0, y: 8, w: 2, h: 2 },
  ],
};

const PRESETS = [
  { id: "980", label: "Desktop", width: 980, icon: <Monitor size={13} /> },
  { id: "700", label: "Tablet", width: 700, icon: <Tablet size={13} /> },
  { id: "500", label: "Phablet", width: 500, icon: <Tablet size={13} /> },
  { id: "340", label: "Mobile", width: 340, icon: <Smartphone size={13} /> },
];

export const Ex14ResponsiveStudio: React.FC = () => {
  const [simWidth, setSimWidth] = useState(980);
  const [layouts, setLayouts] = useState<ResponsiveLayouts>(INITIAL);
  const bp = getBreakpointFromWidth(BREAKPOINTS, simWidth);
  const cols = getColsFromBreakpoint(bp, COLS);

  return (
    <Box style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Box
        className="docs-panel"
        style={{
          padding: "12px 16px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <ToggleGroup
          type="single"
          size="sm"
          value={[String(simWidth)]}
          onValueChange={(v) => v[0] && setSimWidth(Number(v[0]))}
          aria-label="Simulated viewport width"
        >
          {PRESETS.map((p) => (
            <ToggleGroupItem key={p.id} value={p.id}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                {p.icon}
                {p.label}
              </span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        <Box style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <Badge variant="primary" pill>{bp.toUpperCase()} · {cols} cols</Badge>
          <Badge variant="secondary" pill className="tabular-nums">{simWidth}px</Badge>
          <Badge variant="info" pill className="tabular-nums">rowHeight {ROW_HEIGHTS[bp as keyof typeof ROW_HEIGHTS]}px</Badge>
        </Box>
      </Box>

      <Box className="docs-sim-frame" style={{ width: simWidth }}>
        <Box className="docs-sim-chrome">
          <span className="docs-dot-row" aria-hidden="true">
            <span className="docs-win-dot" style={{ background: "#ff5f57" }} />
            <span className="docs-win-dot" style={{ background: "#febc2e" }} />
            <span className="docs-win-dot" style={{ background: "#28c840" }} />
          </span>
          <Text style={{ margin: 0, fontSize: "0.72rem", color: "var(--docs-text-muted)" }} className="tabular-nums">
            Viewport Preview — {simWidth}px
          </Text>
          <span style={{ width: 32 }} />
        </Box>

        <Box style={{ padding: 10 }}>
          <ResponsiveReactGridLayout
            width={simWidth - 20}
            layouts={layouts}
            breakpoints={BREAKPOINTS}
            cols={COLS}
            rowHeight={ROW_HEIGHTS}
            margin={MARGINS}
            containerPadding={[0, 0]}
            onLayoutChange={(_cur: Layout, all) => setLayouts(all)}
            aria-label="Multi-breakpoint simulated responsive studio"
          >
            <div key="hero">
              <GridItemCard title="Primary Canvas" badge={bp.toUpperCase()} badgeVariant="primary">
                <Text style={{ margin: 0, fontSize: "0.82rem", color: "var(--docs-text-secondary)" }}>
                  Switch between Desktop, Tablet, Phablet, and Mobile above. Per-breakpoint rowHeight, margin, and column counts adapt automatically.
                </Text>
              </GridItemCard>
            </div>
            <div key="a"><GridItemCard title="Summary A"><span className="docs-kpi-value">$42K</span></GridItemCard></div>
            <div key="b"><GridItemCard title="Metric B"><span className="docs-kpi-value">94%</span></GridItemCard></div>
            <div key="c"><GridItemCard title="Metric C"><span className="docs-kpi-value">1,248</span></GridItemCard></div>
            <div key="d"><GridItemCard title="Metric D"><span className="docs-kpi-value">18 ms</span></GridItemCard></div>
          </ResponsiveReactGridLayout>
        </Box>
      </Box>
    </Box>
  );
};
