import * as React from "react";
import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  DollarSign,
  Globe2,
  TrendingDown,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  GridItemCard,
  GridToolbar,
  ResponsiveGridLayout,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import { Box } from "kalki-ui/box";
import { Badge } from "kalki-ui/badge";
import { Text } from "kalki-ui/text";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "kalki-ui/table";
import { Modal, ModalBody, ModalHeader, ModalTitle } from "kalki-ui/modal";
import { JsonViewer } from "kalki-ui/json-viewer";
import { AreaChart, BarChart, Sparkline } from "../components/Charts";

const INITIAL_LAYOUTS = {
  lg: [
    { i: "kpi-mrr", x: 0, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
    { i: "kpi-arr", x: 3, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
    { i: "kpi-users", x: 6, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
    { i: "kpi-churn", x: 9, y: 0, w: 3, h: 2, minW: 2, minH: 2 },
    { i: "revenue", x: 0, y: 2, w: 8, h: 4, minW: 4, minH: 3 },
    { i: "channels", x: 8, y: 2, w: 4, h: 4, minW: 3, minH: 3 },
    { i: "regions", x: 0, y: 6, w: 7, h: 4, minW: 4, minH: 3 },
    { i: "activity", x: 7, y: 6, w: 5, h: 4, minW: 3, minH: 3 },
  ],
  md: [
    { i: "kpi-mrr", x: 0, y: 0, w: 5, h: 2 },
    { i: "kpi-arr", x: 5, y: 0, w: 5, h: 2 },
    { i: "kpi-users", x: 0, y: 2, w: 5, h: 2 },
    { i: "kpi-churn", x: 5, y: 2, w: 5, h: 2 },
    { i: "revenue", x: 0, y: 4, w: 10, h: 4 },
    { i: "channels", x: 0, y: 8, w: 5, h: 4 },
    { i: "activity", x: 5, y: 8, w: 5, h: 4 },
    { i: "regions", x: 0, y: 12, w: 10, h: 4 },
  ],
  sm: [
    { i: "kpi-mrr", x: 0, y: 0, w: 3, h: 2 },
    { i: "kpi-arr", x: 3, y: 0, w: 3, h: 2 },
    { i: "kpi-users", x: 0, y: 2, w: 3, h: 2 },
    { i: "kpi-churn", x: 3, y: 2, w: 3, h: 2 },
    { i: "revenue", x: 0, y: 4, w: 6, h: 4 },
    { i: "channels", x: 0, y: 8, w: 6, h: 4 },
    { i: "regions", x: 0, y: 12, w: 6, h: 4 },
    { i: "activity", x: 0, y: 16, w: 6, h: 4 },
  ],
  xs: [
    { i: "kpi-mrr", x: 0, y: 0, w: 4, h: 2 },
    { i: "kpi-arr", x: 0, y: 2, w: 4, h: 2 },
    { i: "kpi-users", x: 0, y: 4, w: 4, h: 2 },
    { i: "kpi-churn", x: 0, y: 6, w: 4, h: 2 },
    { i: "revenue", x: 0, y: 8, w: 4, h: 4 },
    { i: "channels", x: 0, y: 12, w: 4, h: 4 },
    { i: "regions", x: 0, y: 16, w: 4, h: 4 },
    { i: "activity", x: 0, y: 20, w: 4, h: 4 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 520, xs: 0 };
const COLS = { lg: 12, md: 10, sm: 6, xs: 4 };

const KPI_DATA = [
  {
    key: "kpi-mrr",
    title: "Monthly Recurring Rev",
    value: "$148.2K",
    delta: "+14.2%",
    up: true,
    icon: <DollarSign size={14} />,
    spark: [82, 89, 94, 91, 108, 121, 134, 148],
    color: "var(--docs-success)",
  },
  {
    key: "kpi-arr",
    title: "Annual Run Rate",
    value: "$1.78M",
    delta: "+21.8%",
    up: true,
    icon: <TrendingUp size={14} />,
    spark: [110, 118, 126, 139, 146, 158, 169, 178],
    color: "var(--docs-accent)",
  },
  {
    key: "kpi-users",
    title: "Active Workspaces",
    value: "4,892",
    delta: "+8.4%",
    up: true,
    icon: <Users size={14} />,
    spark: [3400, 3620, 3810, 4050, 4280, 4490, 4710, 4892],
    color: "var(--docs-purple)",
  },
  {
    key: "kpi-churn",
    title: "Net Logo Churn",
    value: "1.12%",
    delta: "-0.34%",
    up: false,
    icon: <TrendingDown size={14} />,
    spark: [2.1, 1.9, 1.8, 1.6, 1.5, 1.38, 1.24, 1.12],
    color: "var(--docs-warning)",
  },
];

const REGIONS = [
  { region: "North America", mrr: "$76,400", growth: "+16.4%", accounts: 1942 },
  { region: "Europe (EMEA)", mrr: "$44,120", growth: "+12.8%", accounts: 1418 },
  { region: "Asia-Pacific", mrr: "$19,860", growth: "+24.1%", accounts: 1120 },
  { region: "Latin America", mrr: "$7,820", growth: "+9.5%", accounts: 412 },
];

const FEED = [
  { org: "Acme Cloud", event: "Upgraded to Enterprise", amount: "+$2,400/mo", time: "2m ago" },
  { org: "Helios Labs", event: "Added 18 team seats", amount: "+$540/mo", time: "19m ago" },
  { org: "Northstar AI", event: "Annual invoice paid", amount: "$28,800", time: "1h ago" },
  { org: "Kite Commerce", event: "Started Pro trial", amount: "Trial", time: "2h ago" },
];

export const Ex01SaasAnalytics: React.FC = () => {
  const [exportOpen, setExportOpen] = useState(false);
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
        canUndo={grid.canUndo}
        canRedo={grid.canRedo}
        onUndo={grid.undo}
        onRedo={grid.redo}
        onReset={() => grid.resetLayouts()}
        onExport={() => setExportOpen(true)}
      />

      <ResponsiveGridLayout
        layouts={grid.layouts}
        breakpoints={BREAKPOINTS}
        cols={COLS}
        rowHeight={62}
        margin={[12, 12]}
        containerPadding={[0, 0]}
        isLocked={grid.isLocked}
        draggableHandle=".kfl-drag-handle"
        onBreakpointChange={grid.onBreakpointChange}
        onLayoutChange={grid.onLayoutChange}
        aria-label="Executive SaaS Analytics Dashboard"
      >
        {KPI_DATA.map((kpi) => (
          <div key={kpi.key}>
            <GridItemCard
              title={kpi.title}
              icon={kpi.icon}
              isLocked={grid.isLocked}
              headerActions={
                <Badge size="sm" variant={kpi.up ? "success" : "info"} pill>
                  {kpi.delta}
                </Badge>
              }
            >
              <Box style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", gap: 6 }}>
                <span className="docs-kpi-value">{kpi.value}</span>
                <Sparkline data={kpi.spark} color={kpi.color} height={28} title={`${kpi.title} trend`} />
              </Box>
            </GridItemCard>
          </div>
        ))}

        <div key="revenue">
          <GridItemCard
            title="MRR Growth vs Plan"
            subtitle="Trailing 12 months (USD thousands)"
            badge="Live"
            badgeVariant="success"
            icon={<TrendingUp size={14} />}
            isLocked={grid.isLocked}
          >
            <AreaChart
              title="Monthly recurring revenue versus forecast"
              data={[72, 78, 84, 91, 96, 104, 112, 119, 128, 134, 141, 148]}
              secondaryData={[70, 75, 81, 88, 93, 100, 106, 112, 119, 125, 132, 139]}
              labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
              height={175}
            />
          </GridItemCard>
        </div>

        <div key="channels">
          <GridItemCard
            title="Acquisition Channels"
            subtitle="New ARR share"
            isLocked={grid.isLocked}
          >
            <BarChart
              title="New ARR by channel"
              data={[
                { label: "Direct", value: 64, color: "var(--docs-accent)" },
                { label: "Organic", value: 48, color: "var(--docs-success)" },
                { label: "Partner", value: 39, color: "var(--docs-purple)" },
                { label: "Events", value: 27, color: "var(--docs-warning)" },
              ]}
              unit="K"
              height={175}
            />
          </GridItemCard>
        </div>

        <div key="regions">
          <GridItemCard
            title="Revenue by Region"
            icon={<Globe2 size={14} />}
            flush
            isLocked={grid.isLocked}
          >
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell isHeader>Region</TableCell>
                  <TableCell isHeader>MRR</TableCell>
                  <TableCell isHeader>YoY Growth</TableCell>
                  <TableCell isHeader>Accounts</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {REGIONS.map((r) => (
                  <TableRow key={r.region}>
                    <TableCell>{r.region}</TableCell>
                    <TableCell className="tabular-nums">{r.mrr}</TableCell>
                    <TableCell>
                      <Badge size="sm" variant="success" pill>
                        {r.growth}
                      </Badge>
                    </TableCell>
                    <TableCell className="tabular-nums">{r.accounts.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GridItemCard>
        </div>

        <div key="activity">
          <GridItemCard
            title="Expansion Feed"
            icon={<Activity size={14} />}
            isLocked={grid.isLocked}
          >
            <Box style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {FEED.map((f) => (
                <Box
                  key={f.org}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                    paddingBottom: 9,
                    borderBottom: "1px solid var(--docs-border)",
                  }}
                >
                  <Box style={{ minWidth: 0 }}>
                    <Text style={{ margin: 0, fontWeight: 600, fontSize: "0.82rem" }}>
                      {f.org}
                    </Text>
                    <Text style={{ margin: 0, fontSize: "0.74rem", color: "var(--docs-text-muted)" }}>
                      {f.event} · {f.time}
                    </Text>
                  </Box>
                  <Badge size="sm" variant="primary" pill>
                    <ArrowUpRight size={11} aria-hidden="true" />
                    {f.amount}
                  </Badge>
                </Box>
              ))}
            </Box>
          </GridItemCard>
        </div>
      </ResponsiveGridLayout>

      <Modal open={exportOpen} onClose={() => setExportOpen(false)} size="lg">
        <ModalHeader>
          <ModalTitle>Exported Dashboard Layout</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <JsonViewer data={grid.layouts} />
        </ModalBody>
      </Modal>
    </Box>
  );
};
