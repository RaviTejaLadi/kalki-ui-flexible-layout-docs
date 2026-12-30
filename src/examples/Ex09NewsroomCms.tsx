import * as React from "react";
import { Flame, Newspaper, Pin, User } from "lucide-react";
import {
  GridItemCard,
  GridToolbar,
  ResponsiveGridLayout,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import { Box } from "kalki-ui/box";
import { Badge } from "kalki-ui/badge";
import { Heading } from "kalki-ui/heading";
import { Paragraph } from "kalki-ui/paragraph";
import { Text } from "kalki-ui/text";
import { OrderedList, OrderedListItem } from "kalki-ui/ordered-list";
import { Avatar, AvatarFallback } from "kalki-ui/avatar";

const INITIAL_LAYOUTS = {
  lg: [
    { i: "masthead", x: 0, y: 0, w: 12, h: 1, static: true },
    { i: "lead", x: 0, y: 1, w: 8, h: 4, minW: 4, minH: 3 },
    { i: "trending", x: 8, y: 1, w: 4, h: 4, minW: 3, minH: 3 },
    { i: "tech", x: 0, y: 5, w: 4, h: 3 },
    { i: "design", x: 4, y: 5, w: 4, h: 3 },
    { i: "editors", x: 8, y: 5, w: 4, h: 3 },
  ],
  md: [
    { i: "masthead", x: 0, y: 0, w: 10, h: 1, static: true },
    { i: "lead", x: 0, y: 1, w: 6, h: 4 },
    { i: "trending", x: 6, y: 1, w: 4, h: 4 },
    { i: "tech", x: 0, y: 5, w: 5, h: 3 },
    { i: "design", x: 5, y: 5, w: 5, h: 3 },
    { i: "editors", x: 0, y: 8, w: 10, h: 3 },
  ],
  sm: [
    { i: "masthead", x: 0, y: 0, w: 6, h: 1, static: true },
    { i: "lead", x: 0, y: 1, w: 6, h: 4 },
    { i: "trending", x: 0, y: 5, w: 6, h: 4 },
    { i: "tech", x: 0, y: 9, w: 6, h: 3 },
    { i: "design", x: 0, y: 12, w: 6, h: 3 },
    { i: "editors", x: 0, y: 15, w: 6, h: 3 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 10, sm: 6 };

export const Ex09NewsroomCms: React.FC = () => {
  const grid = useGridLayout({
    initialLayouts: INITIAL_LAYOUTS,
    breakpoints: BREAKPOINTS,
    cols: COLS,
    defaultBreakpoint: "lg",
  });

  return (
    <Box style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <GridToolbar
        breakpoint={grid.breakpoint}
        cols={grid.cols}
        isLocked={grid.isLocked}
        onToggleLock={() => grid.setIsLocked((v) => !v)}
        onReset={() => grid.resetLayouts()}
      />

      <ResponsiveGridLayout
        layouts={grid.layouts}
        breakpoints={BREAKPOINTS}
        cols={COLS}
        rowHeight={58}
        margin={[12, 12]}
        containerPadding={[0, 0]}
        isLocked={grid.isLocked}
        draggableHandle=".kfl-drag-handle"
        onBreakpointChange={grid.onBreakpointChange}
        onLayoutChange={grid.onLayoutChange}
        aria-label="Editorial Newsroom Layout CMS"
      >
        <div key="masthead">
          <Box
            style={{
              height: "100%",
              borderRadius: 12,
              border: "1px solid var(--docs-border)",
              background: "var(--docs-surface)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 16px",
            }}
          >
            <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Pin size={13} color="var(--docs-accent)" aria-hidden="true" />
              <Text style={{ margin: 0, fontWeight: 800, letterSpacing: "-0.02em" }}>
                THE KALKI DISPATCH
              </Text>
            </Box>
            <Badge size="sm" variant="primary" pill>Pinned Masthead · Static</Badge>
          </Box>
        </div>

        <div key="lead">
          <GridItemCard title="Lead Story" badge="Front Page" badgeVariant="danger" icon={<Newspaper size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", gap: 10 }}>
              <Box>
                <Heading as="h2" style={{ margin: 0, fontSize: "clamp(1.2rem, 1rem + 0.6vw, 1.6rem)", lineHeight: 1.2 }}>
                  Modular Canvas Editors Reshape Modern Newsrooms
                </Heading>
                <Paragraph style={{ margin: "10px 0 0", color: "var(--docs-text-secondary)", fontSize: "0.9rem", lineHeight: 1.55 }}>
                  Editors rearrange breaking packages, live graphics, and regional editions in real time without touching stylesheets — keeping mobile readers synchronized via responsive breakpoint rules.
                </Paragraph>
              </Box>
              <Text style={{ margin: 0, fontSize: "0.76rem", color: "var(--docs-text-muted)" }}>
                By Maya Lin · Updated 8 minutes ago · 6 min read
              </Text>
            </Box>
          </GridItemCard>
        </div>

        <div key="trending">
          <GridItemCard title="Most Read" icon={<Flame size={14} />} isLocked={grid.isLocked}>
            <OrderedList style={{ fontSize: "0.83rem", display: "flex", flexDirection: "column", gap: 8 }}>
              <OrderedListItem>Zero-CLS grids with ResizeObserver</OrderedListItem>
              <OrderedListItem>Keyboard drag patterns for WCAG 2.2</OrderedListItem>
              <OrderedListItem>Why scoped CSS beats runtime injection</OrderedListItem>
              <OrderedListItem>Designing dark mode surfaces that rest eyes</OrderedListItem>
              <OrderedListItem>Benchmarks: CSS containment on 50 cards</OrderedListItem>
            </OrderedList>
          </GridItemCard>
        </div>

        <div key="tech">
          <GridItemCard title="Engineering Desk" isLocked={grid.isLocked}>
            <Text style={{ margin: 0, fontWeight: 600, fontSize: "0.9rem" }}>
              Replacing eval-based memoizers with typed pure comparators
            </Text>
            <Text style={{ margin: "6px 0 0", fontSize: "0.8rem", color: "var(--docs-text-muted)" }}>
              Strict CSP headers no longer block interactive dashboard layouts.
            </Text>
          </GridItemCard>
        </div>

        <div key="design">
          <GridItemCard title="Design Systems" isLocked={grid.isLocked}>
            <Text style={{ margin: 0, fontWeight: 600, fontSize: "0.9rem" }}>
              Hairline borders, optical tracking &amp; translucent toolbars
            </Text>
            <Text style={{ margin: "6px 0 0", fontSize: "0.8rem", color: "var(--docs-text-muted)" }}>
              How macOS HIG principles guide density across breakpoints.
            </Text>
          </GridItemCard>
        </div>

        <div key="editors">
          <GridItemCard title="Columnist Spotlight" icon={<User size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Avatar size="md">
                <AvatarFallback>ML</AvatarFallback>
              </Avatar>
              <Box>
                <Text style={{ margin: 0, fontWeight: 700, fontSize: "0.9rem" }}>Maya Lin</Text>
                <Text style={{ margin: 0, fontSize: "0.78rem", color: "var(--docs-text-muted)" }}>
                  Senior Architecture Editor · Coverage: Frontend Systems
                </Text>
              </Box>
            </Box>
          </GridItemCard>
        </div>
      </ResponsiveGridLayout>
    </Box>
  );
};
