import { useState } from "react";
import {
  GridItemCard,
  ResponsiveGridLayout,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import type { CompactType } from "kalki-ui-flexible-layout";
import {
  Badge,
  Button,
  Card,
  CardContent,
  Div,
  Heading,
  LinkButton,
  Paragraph,
  Stack,
  TableList,
  Text,
} from "kalki-ui";
import {
  ArrowRight,
  Boxes,
  Gauge,
  Keyboard,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Type,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Head from "@/components/Head";
import { WindowFrame } from "@/components/shared/WindowFrame";
import { Sparkline } from "@/components/Charts";
import { EXAMPLES } from "@/examples/registry";
import { HeroSection } from "./HeroSection";

const HERO_BREAKPOINTS: Record<string, number> = { lg: 900, md: 620, sm: 460, xs: 0 };
const HERO_COLS: Record<string, number> = { lg: 12, md: 10, sm: 6, xs: 4 };

const HERO_LAYOUTS = {
  lg: [
    { i: "h-rev", x: 0, y: 0, w: 4, h: 2, minW: 2, minH: 2 },
    { i: "h-chart", x: 4, y: 0, w: 5, h: 4, minW: 3, minH: 2 },
    { i: "h-status", x: 9, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
    { i: "h-tip", x: 0, y: 2, w: 4, h: 2, minW: 2, minH: 2 },
    { i: "h-score", x: 9, y: 2, w: 3, h: 2, minW: 2, minH: 2 },
  ],
  md: [
    { i: "h-rev", x: 0, y: 0, w: 5, h: 2 },
    { i: "h-status", x: 5, y: 0, w: 5, h: 2 },
    { i: "h-chart", x: 0, y: 2, w: 10, h: 3 },
    { i: "h-tip", x: 0, y: 5, w: 5, h: 2 },
    { i: "h-score", x: 5, y: 5, w: 5, h: 2 },
  ],
  sm: [
    { i: "h-rev", x: 0, y: 0, w: 3, h: 2 },
    { i: "h-status", x: 3, y: 0, w: 3, h: 2 },
    { i: "h-chart", x: 0, y: 2, w: 6, h: 3 },
    { i: "h-tip", x: 0, y: 5, w: 6, h: 2 },
    { i: "h-score", x: 0, y: 7, w: 6, h: 2 },
  ],
  xs: [
    { i: "h-rev", x: 0, y: 0, w: 4, h: 2 },
    { i: "h-status", x: 0, y: 2, w: 4, h: 2 },
    { i: "h-chart", x: 0, y: 4, w: 4, h: 3 },
    { i: "h-tip", x: 0, y: 7, w: 4, h: 2 },
    { i: "h-score", x: 0, y: 9, w: 4, h: 2 },
  ],
};

const stats = [
  { value: "15", label: "Real-world examples" },
  { value: "8-way", label: "Resize directions" },
  { value: "2.6 KB", label: "Gzipped CSS" },
  { value: "TS", label: "Full type definitions" },
];

const featureList: {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    id: "kalki",
    title: "Built with Kalki UI only",
    description:
      "Composes directly with Kalki UI cards, toolbars, sliders, badges, drawers, modals, tables, and empty states.",
    icon: Boxes,
  },
  {
    id: "csp",
    title: "CSP-safe & bug-free core",
    description:
      "Zero eval(), zero top-level await, NaN-safe min/max constraints, non-mutating compaction, and cycle-proof collision handling.",
    icon: ShieldCheck,
  },
  {
    id: "control",
    title: "Full user control",
    description:
      "Undo/redo stack, localStorage sync, JSON import/export, lock mode, pin/static cards, 8-way resize, overlap, RTL, and imperative ref API.",
    icon: SlidersHorizontal,
  },
  {
    id: "keyboard",
    title: "Keyboard & touch native",
    description:
      "Arrow keys to move, Shift+Arrow to resize, dedicated handle buttons, aria-live announcements, and WCAG coarse touch targets.",
    icon: Keyboard,
  },
  {
    id: "perf",
    title: "Zero-flash responsiveness",
    description:
      "Synchronous breakpoint derivation, ResizeObserver rAF batching, zero-width guards inside hidden tabs, and GPU transforms.",
    icon: Gauge,
  },
  {
    id: "polish",
    title: "macOS design polish",
    description:
      "Calibrated light & dark surfaces, hairline borders, translucent glass chrome, and 4 built-in resize handle styles.",
    icon: Sparkles,
  },
];

const shortcutRows = [
  ["Tab / Shift+Tab", "Focus drag handle buttons or grid cards"],
  ["← / → / ↑ / ↓", "Move focused item (auto-mirrored in RTL)"],
  ["Shift + Arrow Keys", "Resize focused item within min/max bounds"],
  ["+ Button (Palette)", "Single-pointer fallback to add widgets without dragging"],
];

export default function HomePage() {
  const [compactMode, setCompactMode] = useState<CompactType>("vertical");
  const [showGuides, setShowGuides] = useState(false);
  const [isRTL, setIsRTL] = useState(false);
  const [allHandles, setAllHandles] = useState(false);

  const heroGrid = useGridLayout<string>({
    initialLayouts: HERO_LAYOUTS,
    breakpoints: HERO_BREAKPOINTS,
    cols: HERO_COLS,
    defaultBreakpoint: "lg",
    compactType: compactMode,
  });

  return (
    <Div className="docs-page-enter rounded-none bg-transparent transition-none">
      <Head
        title="Home"
        description="Kalki UI Flexible Layout — production-ready, responsive, accessible drag & resize grid layout engine built with Kalki UI."
      />

      <HeroSection />

      <section className="docs-width">
        <WindowFrame
          title="Interactive Playground — Drag cards, resize corners, or toggle options"
          trailing={
            <>
              <Div className="inline-flex items-center gap-0.5 rounded-full border border-border/85 bg-card/85 p-0.5 transition-none">
                {(["vertical", "horizontal", null] as CompactType[]).map((mode) => {
                  const label = mode === null ? "Free" : mode === "vertical" ? "Vertical" : "Horizontal";
                  const active = compactMode === mode;
                  return (
                    <Button
                      key={label}
                      type="button"
                      size="xs"
                      variant={active ? "primary" : "ghost"}
                      className="h-6 rounded-full px-2.5 text-[11px] font-medium"
                      aria-pressed={active}
                      onClick={() => setCompactMode(mode)}
                    >
                      {label}
                    </Button>
                  );
                })}
              </Div>
              <Button
                type="button"
                size="xs"
                variant={showGuides ? "primary" : "outline"}
                className="docs-toggle-pill"
                aria-pressed={showGuides}
                onClick={() => setShowGuides((v) => !v)}
              >
                Guides
              </Button>
              <Button
                type="button"
                size="xs"
                variant={isRTL ? "primary" : "outline"}
                className="docs-toggle-pill"
                aria-pressed={isRTL}
                onClick={() => setIsRTL((v) => !v)}
              >
                RTL
              </Button>
              <Button
                type="button"
                size="xs"
                variant={allHandles ? "primary" : "outline"}
                className="docs-toggle-pill"
                aria-pressed={allHandles}
                onClick={() => setAllHandles((v) => !v)}
              >
                8 Handles
              </Button>
              <Button
                type="button"
                size="xs"
                variant="outline"
                className="docs-toggle-pill"
                onClick={() => heroGrid.resetLayouts()}
              >
                Reset
              </Button>
            </>
          }
        >
          <ResponsiveGridLayout
            layouts={heroGrid.layouts}
            breakpoints={HERO_BREAKPOINTS}
            cols={HERO_COLS}
            rowHeight={58}
            margin={[12, 12]}
            containerPadding={[0, 0]}
            compactType={compactMode}
            isRTL={isRTL}
            showGridLines={showGuides ? "always" : "never"}
            resizeHandles={allHandles ? ["n", "s", "e", "w", "ne", "nw", "se", "sw"] : ["se"]}
            resizeHandleVariant={allHandles ? "pill" : "macos"}
            onBreakpointChange={heroGrid.onBreakpointChange}
            onLayoutChange={heroGrid.onLayoutChange}
            aria-label="Interactive hero bento preview"
          >
            <div key="h-rev">
              <GridItemCard title="Live MRR" badge="+18%" badgeVariant="success">
                <span className="docs-kpi-value">$148.2K</span>
              </GridItemCard>
            </div>
            <div key="h-chart">
              <GridItemCard title="Drag & Resize This Canvas" badge="Interactive" badgeVariant="primary">
                <Div className="flex h-full flex-col justify-between gap-2 bg-transparent">
                  <Text style={{ margin: 0, fontSize: "0.82rem", color: "var(--docs-text-secondary)" }}>
                    Grab any handle, resize corners or edges, toggle RTL, or press Arrow / Shift+Arrow keys when focused.
                  </Text>
                  <Sparkline
                    data={[28, 36, 33, 45, 52, 48, 61, 69, 64, 78, 86, 94]}
                    color="var(--docs-accent)"
                    height={52}
                    title="Revenue growth preview"
                  />
                </Div>
              </GridItemCard>
            </div>
            <div key="h-status">
              <GridItemCard title="Accessibility" badge="WCAG AA" badgeVariant="success">
                <Text style={{ margin: 0, fontSize: "0.8rem", color: "var(--docs-text-muted)" }}>
                  Keyboard, RTL &amp; live region
                </Text>
              </GridItemCard>
            </div>
            <div key="h-tip">
              <GridItemCard title="Responsive">
                <Text style={{ margin: 0, fontSize: "0.8rem", color: "var(--docs-text-secondary)" }}>
                  Active: <strong>{heroGrid.breakpoint.toUpperCase()}</strong> ({heroGrid.cols} cols)
                </Text>
              </GridItemCard>
            </div>
            <div key="h-score">
              <GridItemCard title="CSS Gzip">
                <span className="docs-kpi-value">2.6 KB</span>
              </GridItemCard>
            </div>
          </ResponsiveGridLayout>
        </WindowFrame>
      </section>

      <section className="docs-width pt-10 sm:pt-14">
        <Div className="grid grid-cols-2 gap-3 rounded-none bg-transparent transition-none md:grid-cols-4">
          {stats.map(({ value, label }) => (
            <Div key={label} className="docs-stat-card transition-none">
              <Text size="2xl" className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                {value}
              </Text>
              <Paragraph size="xs" className="mt-1 text-xs font-medium text-muted-foreground">
                {label}
              </Paragraph>
            </Div>
          ))}
        </Div>
      </section>

      <section className="docs-width py-14 sm:py-20">
        <Div className="mb-8 flex flex-wrap items-end justify-between gap-4 rounded-none bg-transparent transition-none">
          <Div className="rounded-none bg-transparent transition-none">
            <Paragraph className="docs-eyebrow mb-2">
              <Type size={13} aria-hidden="true" />
              Capabilities
            </Paragraph>
            <Heading as="h2" className="docs-page-title">
              Built for production workspaces
            </Heading>
          </Div>
          <LinkButton to="/api-reference" variant="outline" className="docs-action docs-action-secondary h-auto">
            View API reference <ArrowRight size={14} aria-hidden="true" />
          </LinkButton>
        </Div>

        <Div className="grid gap-4 rounded-none bg-transparent transition-none sm:grid-cols-2 lg:grid-cols-3">
          {featureList.map(({ id, title, description, icon: Icon }) => (
            <article key={id}>
              <Card className="docs-elevated-card h-full">
                <CardContent className="p-5 sm:p-5">
                  <Stack direction="row" alignItems="start" spacing={14}>
                    <Div className="docs-category-icon rounded-[0.68rem] p-0 transition-none">
                      <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                    </Div>
                    <Div className="min-w-0 flex-1 rounded-none bg-transparent transition-none">
                      <Heading as="h3" className="text-[15px] font-semibold tracking-[-0.015em] text-foreground">
                        {title}
                      </Heading>
                      <Paragraph size="sm" className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
                        {description}
                      </Paragraph>
                    </Div>
                  </Stack>
                </CardContent>
              </Card>
            </article>
          ))}
        </Div>
      </section>

      <section className="docs-width pb-14 sm:pb-20">
        <Div className="mb-8 flex flex-wrap items-end justify-between gap-4 rounded-none bg-transparent transition-none">
          <Div className="rounded-none bg-transparent transition-none">
            <Paragraph className="docs-eyebrow mb-2">
              <Sparkles size={13} aria-hidden="true" />
              Showcase
            </Paragraph>
            <Heading as="h2" className="docs-page-title">
              15 real-world examples
            </Heading>
          </Div>
          <LinkButton to="/examples" variant="primary" className="docs-action docs-action-primary h-auto">
            Browse all examples <ArrowRight size={14} aria-hidden="true" />
          </LinkButton>
        </Div>

        <Div className="grid gap-3 rounded-none bg-transparent sm:grid-cols-2 lg:grid-cols-3">
          {EXAMPLES.map((ex, idx) => (
            <LinkButton
              key={ex.id}
              to={`/examples#${ex.id}`}
              variant="outline"
              className="docs-elevated-card h-full flex-col items-start justify-start p-5 text-left"
              style={{ whiteSpace: "normal" }}
            >
              <Badge size="sm" variant="primary" pill>
                {String(idx + 1).padStart(2, "0")} · {ex.category}
              </Badge>
              <span className="mt-2.5 text-[15px] font-semibold text-foreground">
                {ex.title}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {ex.description}
              </span>
            </LinkButton>
          ))}
        </Div>
      </section>

      <section className="docs-width pb-14 sm:pb-20">
        <Card className="docs-api-card p-4 sm:p-6">
          <Div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-none bg-transparent transition-none">
            <Div className="rounded-none bg-transparent transition-none">
              <Heading as="h2" className="text-lg font-semibold tracking-[-0.02em] text-foreground sm:text-xl">
                Keyboard shortcuts
              </Heading>
              <Paragraph size="sm" className="mt-1 text-muted-foreground">
                Focus any card or drag handle to move and resize using the keyboard.
              </Paragraph>
            </Div>
            <Badge variant="primary" size="sm" pill>
              Built-in
            </Badge>
          </Div>
          <Div className="docs-api-table overflow-x-auto rounded-xl border border-border/85 bg-transparent transition-none">
            <TableList
              columns={["Shortcut", "Action"]}
              rows={shortcutRows.map(([key, action]) => [
                <span key={key} className="docs-kbd">{key}</span>,
                action,
              ])}
            />
          </Div>
        </Card>
      </section>

      <section className="docs-width pb-16 sm:pb-24">
        <Div className="docs-cta-band p-7 text-center transition-none sm:p-12">
          <Heading as="h2" className="mx-auto max-w-xl text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
            Drop into your app in under a minute
          </Heading>
          <Paragraph size="md" className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
            Import the stylesheet pair once, compose your widgets with Kalki UI, and give users complete control over every pixel.
          </Paragraph>
          <Stack direction="row" flexWrap="wrap" justifyContent="center" spacing={12} className="mt-7">
            <LinkButton to="/installation" variant="primary" className="docs-action docs-action-primary h-auto">
              Read installation guide
            </LinkButton>
            <LinkButton to="/examples" variant="outline" className="docs-action docs-action-secondary h-auto">
              Browse 15 examples
            </LinkButton>
          </Stack>
        </Div>
      </section>
    </Div>
  );
}
