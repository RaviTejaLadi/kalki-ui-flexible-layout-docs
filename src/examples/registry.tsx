import type { ExampleMeta } from "./types";
import { Ex01SaasAnalytics } from "./Ex01SaasAnalytics";
import { Ex02TradingTerminal } from "./Ex02TradingTerminal";
import { Ex03DevOpsObservability } from "./Ex03DevOpsObservability";
import { Ex04SprintWorkspace } from "./Ex04SprintWorkspace";
import { Ex05DragBuilder } from "./Ex05DragBuilder";
import { Ex06EcommerceHub } from "./Ex06EcommerceHub";
import { Ex07SmartHomeIoT } from "./Ex07SmartHomeIoT";
import { Ex08BentoPortfolio } from "./Ex08BentoPortfolio";
import { Ex09NewsroomCms } from "./Ex09NewsroomCms";
import { Ex10HealthcareMonitor } from "./Ex10HealthcareMonitor";
import { Ex11MusicStudio } from "./Ex11MusicStudio";
import { Ex12CrmPipeline } from "./Ex12CrmPipeline";
import { Ex13LmsPortal } from "./Ex13LmsPortal";
import { Ex14ResponsiveStudio } from "./Ex14ResponsiveStudio";
import { Ex15MechanicsLab } from "./Ex15MechanicsLab";

export const EXAMPLES: ExampleMeta[] = [
  {
    id: "saas-analytics",
    title: "Executive SaaS Analytics Dashboard",
    shortTitle: "SaaS Analytics",
    category: "Dashboards",
    description:
      "Multi-breakpoint executive revenue dashboard featuring KPI sparklines, MRR vs Plan area chart, channel bars, regional breakdown table, expansion feed, undo/redo, lock toggle, and JSON export modal.",
    features: ["Undo / Redo", "Export JSON", "Breakpoints", "Lock Mode"],
    component: Ex01SaasAnalytics,
    code: `import { ResponsiveGridLayout, GridItemCard, GridToolbar, useGridLayout } from "kalki-ui-flexible-layout";

export function SaasDashboard() {
  const grid = useGridLayout({
    initialLayouts: {
      lg: [
        { i: "kpi-mrr", x: 0, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
        { i: "revenue", x: 0, y: 2, w: 8, h: 4, minW: 4, minH: 3 },
      ],
    },
    storageKey: "saas-dashboard-v1",
  });

  return (
    <>
      <GridToolbar
        breakpoint={grid.breakpoint}
        cols={grid.cols}
        isLocked={grid.isLocked}
        onToggleLock={() => grid.setIsLocked((v) => !v)}
        canUndo={grid.canUndo}
        canRedo={grid.canRedo}
        onUndo={grid.undo}
        onRedo={grid.redo}
        onReset={() => grid.resetLayouts()}
      />
      <ResponsiveGridLayout
        layouts={grid.layouts}
        isLocked={grid.isLocked}
        draggableHandle=".kfl-drag-handle"
        onBreakpointChange={grid.onBreakpointChange}
        onLayoutChange={grid.onLayoutChange}
      >
        <div key="kpi-mrr"><GridItemCard title="Monthly Recurring Rev">$148.2K</GridItemCard></div>
        <div key="revenue"><GridItemCard title="MRR Growth vs Plan">{/* chart */}</GridItemCard></div>
      </ResponsiveGridLayout>
    </>
  );
}`,
  },
  {
    id: "trading-terminal",
    title: "Financial Trading Terminal",
    shortTitle: "Trading Terminal",
    category: "Finance",
    description:
      "High-density trading desk with candlestick OHLC chart, L2 order-book depth bars, interactive buy/sell order calculator, clickable symbol watchlist, and live market news wire.",
    features: ["High Density", "Interactive Controls", "Watchlist Linking"],
    component: Ex02TradingTerminal,
    code: `<ResponsiveGridLayout
  layouts={grid.layouts}
  rowHeight={56}
  margin={[8, 8]}
  draggableHandle=".kfl-drag-handle"
  onBreakpointChange={grid.onBreakpointChange}
  onLayoutChange={grid.onLayoutChange}
>
  <div key="chart"><GridItemCard title={selected.symbol}>{/* OHLC chart */}</GridItemCard></div>
  <div key="orderbook"><GridItemCard title="Order Book">{/* Depth bars */}</GridItemCard></div>
  <div key="ticket"><GridItemCard title="Trade">{/* Order form */}</GridItemCard></div>
  <div key="watchlist"><GridItemCard title="Watchlist" flush>{/* Table */}</GridItemCard></div>
</ResponsiveGridLayout>`,
  },
  {
    id: "devops-observability",
    title: "DevOps & Cloud Observability",
    shortTitle: "DevOps Telemetry",
    category: "Operations",
    description:
      "Real-time cluster monitoring console with pause/resume telemetry streaming, CPU & memory sparklines, SLA radial gauges, latency heatmap, incident alerts, and Kubernetes pod status table.",
    features: ["Live Stream", "Heatmaps", "Radial Gauges", "Alerts"],
    component: Ex03DevOpsObservability,
    code: `// CSS containment on GridItemCard bodies isolates rapid live chart updates
<ResponsiveGridLayout
  layouts={grid.layouts}
  rowHeight={60}
  margin={[12, 12]}
  isLocked={grid.isLocked}
  draggableHandle=".kfl-drag-handle"
>
  <div key="cpu"><GridItemCard title="Cluster CPU" badge={\`\${latestCpu}%\`}>{/* Sparkline */}</GridItemCard></div>
  <div key="heatmap"><GridItemCard title="p95 Latency Heatmap">{/* HeatmapGrid */}</GridItemCard></div>
  <div key="pods"><GridItemCard title="Kubernetes Services" flush>{/* Table */}</GridItemCard></div>
</ResponsiveGridLayout>`,
  },
  {
    id: "sprint-workspace",
    title: "Project Management & Sprint Workspace",
    shortTitle: "Sprint Workspace",
    category: "Productivity",
    description:
      "Agile engineering cockpit pairing sprint velocity bar charts, a Kalki UI Stepper release timeline, status-filtered backlog table, and team capacity roster.",
    features: ["Status Filter", "Kalki Stepper", "Responsive Table"],
    component: Ex04SprintWorkspace,
    code: `<ResponsiveGridLayout layouts={grid.layouts} rowHeight={62} draggableHandle=".kfl-drag-handle">
  <div key="velocity"><GridItemCard title="Sprint Velocity">{/* BarChart */}</GridItemCard></div>
  <div key="milestones"><GridItemCard title="Release Milestones">{/* Stepper */}</GridItemCard></div>
  <div key="tasks"><GridItemCard title="Sprint 24 Backlog" flush>{/* Filtered Table */}</GridItemCard></div>
  <div key="team"><GridItemCard title="Team Capacity">{/* Avatar list */}</GridItemCard></div>
</ResponsiveGridLayout>`,
  },
  {
    id: "drag-builder",
    title: "Drag-from-Palette Dashboard Builder",
    shortTitle: "Widget Builder",
    category: "Builders",
    description:
      "Full end-user layout builder using GridPalette with native drag-to-grid dropping (isDroppable), click-to-add keyboard/touch fallback, snap grid guides, remove buttons, auto-arrange, and empty canvas state.",
    features: ["isDroppable", "GridPalette", "Auto Arrange", "Empty State"],
    component: Ex05DragBuilder,
    code: `<GridPalette
  items={TEMPLATES}
  onItemDragStart={(tpl) => { draggingTplRef.current = tpl; }}
  onItemAdd={(tpl) => appendWidget(tpl)}
/>

<ResponsiveGridLayout
  layouts={grid.layouts}
  isDroppable
  showGridLines="always"
  droppingItem={{ i: "__drop_preview__", w: 4, h: 3 }}
  onDropDragOver={() => draggingTplRef.current}
  onDrop={handleDrop}
>
  {widgets.map((w) => (
    <div key={w.id}>
      <GridItemCard title={w.title} onRemove={() => removeWidget(w.id)}>
        {renderWidgetBody(w)}
      </GridItemCard>
    </div>
  ))}
</ResponsiveGridLayout>`,
  },
  {
    id: "ecommerce-hub",
    title: "E-Commerce Operations Hub",
    shortTitle: "E-Commerce Hub",
    category: "Commerce",
    description:
      "Retail command center combining a pinned static campaign banner, gross sales & AOV KPIs, order fulfillment queue, sales-by-channel donut chart, and low-inventory alert.",
    features: ["Static Banner", "Donut Chart", "Fulfillment Queue"],
    component: Ex06EcommerceHub,
    code: `const layouts = {
  lg: [
    { i: "promo", x: 0, y: 0, w: 12, h: 2, static: true },
    { i: "orders", x: 0, y: 4, w: 8, h: 4 },
    { i: "channels", x: 8, y: 4, w: 4, h: 4 },
  ],
};`,
  },
  {
    id: "smart-home-iot",
    title: "Smart Home & IoT Control Center",
    shortTitle: "Smart Home IoT",
    category: "IoT",
    description:
      "Interactive home automation console with climate +/- controls, room lighting toggles, security arm/lock switch, quick scene presets, camera status tiles, and hourly energy usage bars.",
    features: ["Live Toggles", "Scene Presets", "Touch Friendly"],
    component: Ex07SmartHomeIoT,
    code: `<GridItemCard title="Lighting">
  {Object.entries(lights).map(([room, on]) => (
    <Toggle key={room} variant="outline" pressed={on} onPressedChange={() => toggleRoom(room)}>
      {room}
    </Toggle>
  ))}
</GridItemCard>`,
  },
  {
    id: "bento-portfolio",
    title: "Bento Portfolio & Agency Showcase",
    shortTitle: "Bento Portfolio",
    category: "Marketing",
    description:
      "Editorial asymmetric Bento grid using headerless GridItemCard tiles, gradient surfaces, availability pill, featured case studies, stack tags, and quote tile — rearrangeable directly in place.",
    features: ["Headerless Tiles", "Editorial Bento", "Smooth Reflow"],
    component: Ex08BentoPortfolio,
    code: `<ResponsiveGridLayout layouts={grid.layouts} rowHeight={62} margin={[14, 14]}>
  <div key="bio"><GridItemCard hideHeader>{/* Studio bio */}</GridItemCard></div>
  <div key="case-1"><GridItemCard hideHeader>{/* Case study */}</GridItemCard></div>
  <div key="stack"><GridItemCard hideHeader>{/* Tag cloud */}</GridItemCard></div>
</ResponsiveGridLayout>`,
  },
  {
    id: "newsroom-cms",
    title: "Editorial Newsroom & Magazine CMS",
    shortTitle: "Newsroom CMS",
    category: "Publishing",
    description:
      "Front-page layout desk with a pinned static masthead, lead story hero, most-read ordered list, engineering & design desk cards, and columnist spotlight.",
    features: ["Pinned Masthead", "Editorial Hierarchy", "Ordered Lists"],
    component: Ex09NewsroomCms,
    code: `const INITIAL_LAYOUTS = {
  lg: [
    { i: "masthead", x: 0, y: 0, w: 12, h: 1, static: true },
    { i: "lead", x: 0, y: 1, w: 8, h: 4 },
    { i: "trending", x: 8, y: 1, w: 4, h: 4 },
  ],
};`,
  },
  {
    id: "healthcare-monitor",
    title: "Healthcare Patient Monitoring Board",
    shortTitle: "Patient Monitor",
    category: "Healthcare",
    description:
      "Clinical bedside telemetry view with HR, SpO2, BP, and temperature trend sparklines, medication schedule table, clinical triage alerts, and assigned care team roster.",
    features: ["Vital Sparklines", "Clinical Alerts", "Clear Contrast"],
    component: Ex10HealthcareMonitor,
    code: `<ResponsiveGridLayout layouts={grid.layouts} rowHeight={56} margin={[12, 12]}>
  {vitals.map((v) => (
    <div key={v.id}>
      <GridItemCard title={v.title} badge={v.status} badgeVariant={v.variant}>
        <Sparkline data={v.data} color={v.color} title={v.title} />
      </GridItemCard>
    </div>
  ))}
</ResponsiveGridLayout>`,
  },
  {
    id: "music-studio",
    title: "Media & Music Studio Workspace",
    shortTitle: "Music Studio",
    category: "Media",
    description:
      "Audio production cockpit with a pinned static transport bar, interactive play/pause master waveform display, multi-channel volume mixer with mute toggles, and stems inventory.",
    features: ["Pinned Transport", "Waveform Bars", "Channel Faders"],
    component: Ex11MusicStudio,
    code: `<ResponsiveGridLayout layouts={grid.layouts} rowHeight={56} draggableHandle=".kfl-drag-handle">
  <div key="transport">{/* Pinned static transport bar */}</div>
  <div key="wave"><GridItemCard title="Master Waveform">{/* WaveformBars */}</GridItemCard></div>
  <div key="mixer"><GridItemCard title="Channel Mixer">{/* Sliders + Mute */}</GridItemCard></div>
</ResponsiveGridLayout>`,
  },
  {
    id: "crm-pipeline",
    title: "CRM Sales Pipeline & Revenue Cockpit",
    shortTitle: "CRM Pipeline",
    category: "Sales",
    description:
      "Revenue team cockpit showcasing quota attainment radial gauge, weighted stage bar chart, active enterprise opportunities table, and rep leaderboard.",
    features: ["Quota Gauge", "Stage Funnel", "Leaderboard"],
    component: Ex12CrmPipeline,
    code: `<ResponsiveGridLayout layouts={grid.layouts} rowHeight={56} margin={[12, 12]}>
  <div key="quota"><GridItemCard title="Q4 Quota Attainment">{/* RadialGauge */}</GridItemCard></div>
  <div key="stages"><GridItemCard title="Pipeline by Stage">{/* BarChart */}</GridItemCard></div>
  <div key="deals"><GridItemCard title="Top Active Opportunities" flush>{/* Table */}</GridItemCard></div>
</ResponsiveGridLayout>`,
  },
  {
    id: "lms-portal",
    title: "Academic & LMS Course Portal",
    shortTitle: "LMS Portal",
    category: "Education",
    description:
      "Student workspace with term credit completion gauge, course score breakdown bars, upcoming assignment deadlines table, and faculty announcements.",
    features: ["Progress Ring", "Deadlines Table", "Announcements"],
    component: Ex13LmsPortal,
    code: `<ResponsiveGridLayout layouts={grid.layouts} rowHeight={56} margin={[12, 12]}>
  <div key="progress"><GridItemCard title="Term Completion">{/* RadialGauge */}</GridItemCard></div>
  <div key="grades"><GridItemCard title="Course Score Breakdown">{/* BarChart */}</GridItemCard></div>
  <div key="assignments"><GridItemCard title="Upcoming Deadlines" flush>{/* Table */}</GridItemCard></div>
</ResponsiveGridLayout>`,
  },
  {
    id: "responsive-studio",
    title: "Multi-Breakpoint Responsive Studio",
    shortTitle: "Responsive Studio",
    category: "Responsive",
    description:
      "Interactive viewport simulator demonstrating per-breakpoint rowHeight, margin, and column counts across Desktop, Tablet, Phablet, and Mobile frame widths.",
    features: ["Viewport Simulator", "Per-BP rowHeight", "Per-BP margin"],
    component: Ex14ResponsiveStudio,
    code: `<ResponsiveReactGridLayout
  width={simWidth}
  layouts={layouts}
  breakpoints={{ xxl: 1200, xl: 980, lg: 820, md: 640, sm: 460, xs: 0 }}
  cols={{ xxl: 12, xl: 12, lg: 10, md: 8, sm: 4, xs: 2 }}
  rowHeight={{ xxl: 58, xl: 54, lg: 52, md: 50, sm: 48, xs: 44 }}
  margin={{ xxl: [14, 14], lg: [10, 10], sm: [8, 8], xs: [6, 6] }}
>
  {/* items */}
</ResponsiveReactGridLayout>`,
  },
  {
    id: "mechanics-lab",
    title: "Advanced Mechanics Lab",
    shortTitle: "Mechanics Lab",
    category: "Core Engine",
    description:
      "Hands-on sandbox exercising every grid engine primitive together: 8-direction resize handles, static pinned items, aspect-ratio locking, horizontal compaction, overlap layering, collision prevention, bounded drag, RTL mirroring, and Arrow/Shift+Arrow keyboard controls.",
    features: ["8 Resize Handles", "RTL", "Overlap", "Aspect Ratio", "Keyboard"],
    component: Ex15MechanicsLab,
    code: `<ResponsiveGridLayout
  layouts={grid.layouts}
  compactType={compactMode}
  allowOverlap={allowOverlap}
  preventCollision={preventCollision}
  isBounded={isBounded}
  isRTL={isRTL}
  resizeHandles={["n", "s", "e", "w", "ne", "nw", "se", "sw"]}
  resizeHandleVariant="pill"
  showGridLines="always"
  enableKeyboard
>
  <div key="pinned">{/* static: true */}</div>
  <div key="aspect">{/* aspectRatio: 2 */}</div>
</ResponsiveGridLayout>`,
  },
];
