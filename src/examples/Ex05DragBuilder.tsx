import * as React from "react";
import { useRef, useState } from "react";
import { BarChart3, Bell, FileText, Gauge, LineChart, StickyNote } from "lucide-react";
import {
  GridEmptyState,
  GridItemCard,
  GridPalette,
  GridToolbar,
  ResponsiveGridLayout,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import type { Layout, LayoutItem, PaletteItemTemplate } from "kalki-ui-flexible-layout";
import { Box } from "kalki-ui/box";
import { Badge } from "kalki-ui/badge";
import { Text } from "kalki-ui/text";
import { Alert, AlertBody, AlertHeader } from "kalki-ui/alert";
import { AreaChart, BarChart, RadialGauge } from "../components/Charts";

type WidgetKind = "kpi" | "area" | "bar" | "gauge" | "alert" | "note";

interface BuilderWidget {
  id: string;
  kind: WidgetKind;
  title: string;
}

const TEMPLATES: (PaletteItemTemplate & { kind: WidgetKind })[] = [
  { id: "kpi", kind: "kpi", label: "KPI Metric", description: "Compact headline figure", w: 3, h: 2, icon: <FileText size={14} /> },
  { id: "area", kind: "area", label: "Area Chart", description: "Time-series trend", w: 6, h: 4, icon: <LineChart size={14} /> },
  { id: "bar", kind: "bar", label: "Bar Breakdown", description: "Categorical compare", w: 6, h: 4, icon: <BarChart3 size={14} /> },
  { id: "gauge", kind: "gauge", label: "Radial Gauge", description: "Goal progress ring", w: 3, h: 3, icon: <Gauge size={14} /> },
  { id: "alert", kind: "alert", label: "Status Alert", description: "Pinned notice", w: 4, h: 2, icon: <Bell size={14} /> },
  { id: "note", kind: "note", label: "Sticky Note", description: "Free-form memo", w: 4, h: 3, icon: <StickyNote size={14} /> },
];

const INITIAL_WIDGETS: BuilderWidget[] = [
  { id: "w-1", kind: "area", title: "Weekly Traffic" },
  { id: "w-2", kind: "gauge", title: "Goal Completion" },
  { id: "w-3", kind: "kpi", title: "Conversion Rate" },
];

const INITIAL_LAYOUTS = {
  lg: [
    { i: "w-1", x: 0, y: 0, w: 6, h: 4, minW: 3, minH: 2 },
    { i: "w-2", x: 6, y: 0, w: 3, h: 3, minW: 2, minH: 2 },
    { i: "w-3", x: 9, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
  ],
  md: [
    { i: "w-1", x: 0, y: 0, w: 6, h: 4 },
    { i: "w-2", x: 6, y: 0, w: 4, h: 3 },
    { i: "w-3", x: 6, y: 3, w: 4, h: 2 },
  ],
  sm: [
    { i: "w-1", x: 0, y: 0, w: 6, h: 4 },
    { i: "w-2", x: 0, y: 4, w: 3, h: 3 },
    { i: "w-3", x: 3, y: 4, w: 3, h: 2 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 10, sm: 6 };

export const Ex05DragBuilder: React.FC = () => {
  const [widgets, setWidgets] = useState<BuilderWidget[]>(INITIAL_WIDGETS);
  const [showGuides, setShowGuides] = useState(true);
  const draggingTplRef = useRef<(typeof TEMPLATES)[number] | null>(null);
  const counterRef = useRef(4);

  const grid = useGridLayout({
    initialLayouts: INITIAL_LAYOUTS,
    breakpoints: BREAKPOINTS,
    cols: COLS,
    defaultBreakpoint: "lg",
  });

  const appendWidget = (tpl: (typeof TEMPLATES)[number], x?: number, y?: number) => {
    const id = `w-${counterRef.current++}`;
    setWidgets((prev) => [...prev, { id, kind: tpl.kind, title: `${tpl.label} #${counterRef.current - 1}` }]);
    grid.addItem({ i: id, w: tpl.w, h: tpl.h, x, y, minW: 2, minH: 2 });
  };

  const handleDrop = (_layout: Layout, droppedItem: LayoutItem | null) => {
    const tpl = draggingTplRef.current;
    draggingTplRef.current = null;
    if (!tpl || !droppedItem) return;
    appendWidget(tpl, droppedItem.x, droppedItem.y);
  };

  const removeWidget = (id: string) => {
    setWidgets((prev) => prev.filter((w) => w.id !== id));
    grid.removeItem(id);
  };

  const renderWidgetBody = (w: BuilderWidget) => {
    switch (w.kind) {
      case "kpi":
        return (
          <Box style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span className="docs-kpi-value">4.82%</span>
            <Badge size="sm" variant="success" pill>+0.6% vs last week</Badge>
          </Box>
        );
      case "area":
        return <AreaChart title={w.title} data={[18, 24, 21, 32, 29, 38, 44, 41, 52]} height={150} />;
      case "bar":
        return (
          <BarChart
            title={w.title}
            data={[
              { label: "Q1", value: 42 },
              { label: "Q2", value: 58 },
              { label: "Q3", value: 51 },
              { label: "Q4", value: 74, color: "var(--docs-success)" },
            ]}
            height={150}
          />
        );
      case "gauge":
        return (
          <Box style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}>
            <RadialGauge value={76} label="Target" />
          </Box>
        );
      case "alert":
        return (
          <Alert variant="info">
            <AlertHeader>Scheduled Maintenance</AlertHeader>
            <AlertBody>US cluster rolling update on Sunday 02:00 UTC.</AlertBody>
          </Alert>
        );
      case "note":
        return (
          <Text style={{ margin: 0, fontSize: "0.84rem", color: "var(--docs-text-secondary)", lineHeight: 1.5 }}>
            Drag any item from the palette on the left (or click its + button for keyboard/touch access) to build your custom workspace!
          </Text>
        );
    }
  };

  return (
    <Box style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <GridToolbar
        breakpoint={grid.breakpoint}
        cols={grid.cols}
        isLocked={grid.isLocked}
        onToggleLock={() => grid.setIsLocked((v) => !v)}
        showGridLines={showGuides}
        onToggleGridLines={() => setShowGuides((v) => !v)}
        canUndo={grid.canUndo}
        canRedo={grid.canRedo}
        onUndo={grid.undo}
        onRedo={grid.redo}
        onAutoArrange={() => grid.autoArrange()}
        onReset={() => {
          setWidgets(INITIAL_WIDGETS);
          grid.resetLayouts();
        }}
      />

      <Box className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-3">
        <Box className="docs-panel" style={{ padding: 12 }}>
          <GridPalette
            title="Drag or Click to Add"
            items={TEMPLATES}
            onItemDragStart={(tpl) => {
              draggingTplRef.current = tpl as (typeof TEMPLATES)[number];
            }}
            onItemAdd={(tpl) => appendWidget(tpl as (typeof TEMPLATES)[number])}
          />
        </Box>

        <Box>
          {widgets.length === 0 ? (
            <GridEmptyState
              actionLabel="Add Starter Chart"
              onAction={() => appendWidget(TEMPLATES[1])}
            />
          ) : (
            <ResponsiveGridLayout
              layouts={grid.layouts}
              breakpoints={BREAKPOINTS}
              cols={COLS}
              rowHeight={58}
              margin={[12, 12]}
              containerPadding={[0, 0]}
              minHeight={360}
              isLocked={grid.isLocked}
              isDroppable
              showGridLines={showGuides ? "always" : "never"}
              droppingItem={{
                i: "__drop_preview__",
                w: draggingTplRef.current?.w ?? 4,
                h: draggingTplRef.current?.h ?? 3,
              }}
              onDropDragOver={() =>
                draggingTplRef.current
                  ? { w: draggingTplRef.current.w, h: draggingTplRef.current.h }
                  : { w: 4, h: 3 }
              }
              onDrop={handleDrop}
              draggableHandle=".kfl-drag-handle"
              onBreakpointChange={grid.onBreakpointChange}
              onLayoutChange={grid.onLayoutChange}
              aria-label="Drag-from-palette dashboard builder"
            >
              {widgets.map((w) => (
                <div key={w.id}>
                  <GridItemCard
                    title={w.title}
                    isLocked={grid.isLocked}
                    onRemove={() => removeWidget(w.id)}
                  >
                    {renderWidgetBody(w)}
                  </GridItemCard>
                </div>
              ))}
            </ResponsiveGridLayout>
          )}
        </Box>
      </Box>
    </Box>
  );
};
