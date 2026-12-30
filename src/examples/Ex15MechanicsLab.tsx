import * as React from "react";
import { useState } from "react";
import { Compass, Layers, Lock, Move, Scaling } from "lucide-react";
import {
  GridItemCard,
  ResponsiveGridLayout,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import type { CompactType, ResizeHandleAxis } from "kalki-ui-flexible-layout";
import { Box } from "kalki-ui/box";
import { Badge } from "kalki-ui/badge";
import { Text } from "kalki-ui/text";
import { Toggle, ToggleGroup, ToggleGroupItem } from "kalki-ui/toggle";
import { Button } from "kalki-ui/button";

const ALL_HANDLES: ResizeHandleAxis[] = ["n", "s", "e", "w", "ne", "nw", "se", "sw"];

const INITIAL_LAYOUTS = {
  lg: [
    { i: "pinned", x: 0, y: 0, w: 4, h: 2, static: true },
    { i: "eight-way", x: 4, y: 0, w: 4, h: 3, minW: 2, minH: 2 },
    { i: "aspect", x: 8, y: 0, w: 4, h: 2, aspectRatio: 2, minW: 2, minH: 1 },
    { i: "free", x: 0, y: 2, w: 4, h: 3, minW: 2, minH: 2 },
    { i: "kbd", x: 4, y: 3, w: 8, h: 2, minW: 3, minH: 2 },
  ],
  md: [
    { i: "pinned", x: 0, y: 0, w: 5, h: 2, static: true },
    { i: "eight-way", x: 5, y: 0, w: 5, h: 3 },
    { i: "aspect", x: 0, y: 2, w: 4, h: 2, aspectRatio: 2 },
    { i: "free", x: 0, y: 4, w: 5, h: 3 },
    { i: "kbd", x: 5, y: 4, w: 5, h: 3 },
  ],
  sm: [
    { i: "pinned", x: 0, y: 0, w: 6, h: 2, static: true },
    { i: "eight-way", x: 0, y: 2, w: 6, h: 3 },
    { i: "aspect", x: 0, y: 5, w: 6, h: 3, aspectRatio: 2 },
    { i: "free", x: 0, y: 8, w: 6, h: 3 },
    { i: "kbd", x: 0, y: 11, w: 6, h: 2 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 10, sm: 6 };

export const Ex15MechanicsLab: React.FC = () => {
  const [compactMode, setCompactMode] = useState<CompactType>("vertical");
  const [allowOverlap, setAllowOverlap] = useState(false);
  const [preventCollision, setPreventCollision] = useState(false);
  const [isBounded, setIsBounded] = useState(true);
  const [isRTL, setIsRTL] = useState(false);
  const [allHandles, setAllHandles] = useState(true);
  const [showGuides, setShowGuides] = useState(true);

  const grid = useGridLayout({
    initialLayouts: INITIAL_LAYOUTS,
    breakpoints: BREAKPOINTS,
    cols: COLS,
    defaultBreakpoint: "lg",
    compactType: compactMode,
  });

  return (
    <Box style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Box
        className="docs-panel"
        style={{
          padding: "12px 14px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 8,
        }}
      >
        <ToggleGroup
          type="single"
          size="sm"
          value={[compactMode === null ? "free" : compactMode]}
          onValueChange={(v) => {
            if (!v[0]) return;
            setCompactMode(v[0] === "free" ? null : (v[0] as CompactType));
          }}
          aria-label="Compaction mode"
        >
          <ToggleGroupItem value="vertical">Vertical</ToggleGroupItem>
          <ToggleGroupItem value="horizontal">Horizontal</ToggleGroupItem>
          <ToggleGroupItem value="free">Free</ToggleGroupItem>
        </ToggleGroup>

        <Toggle size="sm" variant="outline" pressed={allowOverlap} onPressedChange={setAllowOverlap}>
          Overlap
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={preventCollision} onPressedChange={setPreventCollision}>
          No Collision
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={isBounded} onPressedChange={setIsBounded}>
          Bounded
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={isRTL} onPressedChange={setIsRTL}>
          RTL
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={allHandles} onPressedChange={setAllHandles}>
          8 Handles
        </Toggle>
        <Toggle size="sm" variant="outline" pressed={showGuides} onPressedChange={setShowGuides}>
          Guides
        </Toggle>

        <Button size="xs" variant="ghost" onClick={() => grid.resetLayouts()}>
          Reset
        </Button>
      </Box>

      <ResponsiveGridLayout
        layouts={grid.layouts}
        breakpoints={BREAKPOINTS}
        cols={COLS}
        rowHeight={62}
        margin={[12, 12]}
        containerPadding={[8, 8]}
        compactType={compactMode}
        allowOverlap={allowOverlap}
        preventCollision={preventCollision}
        isBounded={isBounded}
        isRTL={isRTL}
        resizeHandles={allHandles ? ALL_HANDLES : ["se"]}
        resizeHandleVariant={allHandles ? "pill" : "macos"}
        showGridLines={showGuides ? "always" : "never"}
        enableKeyboard
        onBreakpointChange={grid.onBreakpointChange}
        onLayoutChange={grid.onLayoutChange}
        aria-label="Advanced grid mechanics laboratory"
      >
        <div key="pinned">
          <GridItemCard title="Static Pinned" icon={<Lock size={14} />} badge="static: true" badgeVariant="warning" isLocked showDragHandle={false}>
            <Text style={{ margin: 0, fontSize: "0.8rem", color: "var(--docs-text-secondary)" }}>
              Cannot be dragged or resized; other items route around it smoothly.
            </Text>
          </GridItemCard>
        </div>

        <div key="eight-way">
          <GridItemCard title="8-Direction Resize" icon={<Scaling size={14} />} badge="N/S/E/W/NE/NW/SE/SW" badgeVariant="primary">
            <Text style={{ margin: 0, fontSize: "0.8rem", color: "var(--docs-text-secondary)" }}>
              Drag any corner or edge pill to resize smoothly in all 8 directions without snapping back at container boundaries.
            </Text>
          </GridItemCard>
        </div>

        <div key="aspect">
          <GridItemCard title="Aspect Ratio 2:1" icon={<Compass size={14} />} badge="Locked 2:1" badgeVariant="info">
            <Text style={{ margin: 0, fontSize: "0.8rem", color: "var(--docs-text-secondary)" }}>
              Preserves its 2:1 grid-unit proportion as you resize.
            </Text>
          </GridItemCard>
        </div>

        <div key="free">
          <GridItemCard title="Layering &amp; Overlap" icon={<Layers size={14} />}>
            <Text style={{ margin: 0, fontSize: "0.8rem", color: "var(--docs-text-secondary)" }}>
              Switch compaction to <strong>Free</strong> and toggle <strong>Overlap</strong> to stack items freely like a design canvas.
            </Text>
          </GridItemCard>
        </div>

        <div key="kbd">
          <GridItemCard title="Full Keyboard Control" icon={<Move size={14} />} badge="WCAG Ready" badgeVariant="success">
            <Box style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
              <Badge variant="secondary" size="sm">Tab</Badge>
              <Text style={{ margin: 0, fontSize: "0.78rem" }}>focus card</Text>
              <Badge variant="secondary" size="sm">Arrow Keys</Badge>
              <Text style={{ margin: 0, fontSize: "0.78rem" }}>move</Text>
              <Badge variant="secondary" size="sm">Shift + Arrow</Badge>
              <Text style={{ margin: 0, fontSize: "0.78rem" }}>resize</Text>
            </Box>
          </GridItemCard>
        </div>
      </ResponsiveGridLayout>
    </Box>
  );
};
