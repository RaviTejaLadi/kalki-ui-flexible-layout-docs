import * as React from "react";
import { useEffect, useState } from "react";
import { AlertTriangle, Cpu, Pause, Play, Server, Zap } from "lucide-react";
import {
  GridItemCard,
  GridToolbar,
  ResponsiveGridLayout,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import { Box } from "kalki-ui/box";
import { Badge } from "kalki-ui/badge";
import { Button, ButtonIcon, ButtonText } from "kalki-ui/button";
import { Alert, AlertBody, AlertHeader } from "kalki-ui/alert";
import { Table, TableBody, TableCell, TableHead, TableRow } from "kalki-ui/table";
import { HeatmapGrid, RadialGauge, Sparkline } from "../components/Charts";

const INITIAL_LAYOUTS = {
  lg: [
    { i: "cpu", x: 0, y: 0, w: 3, h: 3, minW: 2, minH: 2 },
    { i: "memory", x: 3, y: 0, w: 3, h: 3, minW: 2, minH: 2 },
    { i: "uptime", x: 6, y: 0, w: 3, h: 3, minW: 2, minH: 2 },
    { i: "error-rate", x: 9, y: 0, w: 3, h: 3, minW: 2, minH: 2 },
    { i: "heatmap", x: 0, y: 3, w: 7, h: 3, minW: 4, minH: 3 },
    { i: "incidents", x: 7, y: 3, w: 5, h: 3, minW: 3, minH: 3 },
    { i: "pods", x: 0, y: 6, w: 12, h: 4, minW: 6, minH: 3 },
  ],
  md: [
    { i: "cpu", x: 0, y: 0, w: 5, h: 3 },
    { i: "memory", x: 5, y: 0, w: 5, h: 3 },
    { i: "uptime", x: 0, y: 3, w: 5, h: 3 },
    { i: "error-rate", x: 5, y: 3, w: 5, h: 3 },
    { i: "heatmap", x: 0, y: 6, w: 10, h: 3 },
    { i: "incidents", x: 0, y: 9, w: 10, h: 3 },
    { i: "pods", x: 0, y: 12, w: 10, h: 4 },
  ],
  sm: [
    { i: "cpu", x: 0, y: 0, w: 3, h: 3 },
    { i: "memory", x: 3, y: 0, w: 3, h: 3 },
    { i: "uptime", x: 0, y: 3, w: 3, h: 3 },
    { i: "error-rate", x: 3, y: 3, w: 3, h: 3 },
    { i: "heatmap", x: 0, y: 6, w: 6, h: 3 },
    { i: "incidents", x: 0, y: 9, w: 6, h: 3 },
    { i: "pods", x: 0, y: 12, w: 6, h: 4 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 10, sm: 6 };

export const Ex03DevOpsObservability: React.FC = () => {
  const [live, setLive] = useState(true);
  const [cpuSeries, setCpuSeries] = useState([42, 46, 44, 51, 55, 49, 53, 58, 52, 56]);
  const [memSeries, setMemSeries] = useState([68, 69, 71, 70, 72, 74, 73, 75, 74, 76]);

  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => {
      setCpuSeries((prev) => [...prev.slice(1), Math.round(38 + Math.random() * 32)]);
      setMemSeries((prev) => [...prev.slice(1), Math.round(66 + Math.random() * 14)]);
    }, 1800);
    return () => clearInterval(id);
  }, [live]);

  const grid = useGridLayout({
    initialLayouts: INITIAL_LAYOUTS,
    breakpoints: BREAKPOINTS,
    cols: COLS,
    defaultBreakpoint: "lg",
  });

  const latestCpu = cpuSeries[cpuSeries.length - 1];
  const latestMem = memSeries[memSeries.length - 1];

  return (
    <Box style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <GridToolbar
        breakpoint={grid.breakpoint}
        cols={grid.cols}
        isLocked={grid.isLocked}
        onToggleLock={() => grid.setIsLocked((v) => !v)}
        onReset={() => grid.resetLayouts()}
        extraActions={
          <Button size="xs" variant={live ? "warning" : "success"} onClick={() => setLive((v) => !v)}>
            <ButtonIcon>{live ? <Pause size={12} /> : <Play size={12} />}</ButtonIcon>
            <ButtonText>{live ? "Pause stream" : "Resume stream"}</ButtonText>
          </Button>
        }
      />

      <ResponsiveGridLayout
        layouts={grid.layouts}
        breakpoints={BREAKPOINTS}
        cols={COLS}
        rowHeight={60}
        margin={[12, 12]}
        containerPadding={[0, 0]}
        isLocked={grid.isLocked}
        draggableHandle=".kfl-drag-handle"
        onBreakpointChange={grid.onBreakpointChange}
        onLayoutChange={grid.onLayoutChange}
        aria-label="DevOps Cloud Observability Board"
      >
        <div key="cpu">
          <GridItemCard title="Cluster CPU" icon={<Cpu size={14} />} badge={`${latestCpu}%`} badgeVariant="info" isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
              <span className="docs-kpi-value">{latestCpu}%</span>
              <Sparkline data={cpuSeries} color="var(--docs-accent)" height={44} title="CPU utilization trend" />
            </Box>
          </GridItemCard>
        </div>

        <div key="memory">
          <GridItemCard title="Memory Pool" icon={<Server size={14} />} badge={`${latestMem}%`} badgeVariant="warning" isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
              <span className="docs-kpi-value">{latestMem}%</span>
              <Sparkline data={memSeries} color="var(--docs-warning)" height={44} title="Memory pool utilization trend" />
            </Box>
          </GridItemCard>
        </div>

        <div key="uptime">
          <GridItemCard title="SLA Uptime" isLocked={grid.isLocked}>
            <Box style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
              <RadialGauge value={99.94} label="30d SLA" color="var(--docs-success)" />
            </Box>
          </GridItemCard>
        </div>

        <div key="error-rate">
          <GridItemCard title="Error Budget" isLocked={grid.isLocked}>
            <Box style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
              <RadialGauge value={82} label="Remaining" color="var(--docs-purple)" />
            </Box>
          </GridItemCard>
        </div>

        <div key="heatmap">
          <GridItemCard title="p95 Latency Heatmap" subtitle="eu-west-1 · last 36 buckets" icon={<Zap size={14} />} isLocked={grid.isLocked}>
            <HeatmapGrid
              title="Service latency distribution heatmap"
              cols={12}
              values={[
                18, 22, 19, 25, 34, 42, 29, 24, 19, 17, 21, 20,
                21, 28, 36, 48, 65, 71, 52, 33, 25, 22, 19, 24,
                16, 19, 24, 31, 38, 44, 29, 21, 18, 17, 20, 22,
              ]}
            />
          </GridItemCard>
        </div>

        <div key="incidents">
          <GridItemCard title="Active Incidents" icon={<AlertTriangle size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Alert variant="warning">
                <AlertHeader>Elevated p99 latency on payments-api</AlertHeader>
                <AlertBody>Autoscaler added 3 replicas in us-east-1b.</AlertBody>
              </Alert>
              <Alert variant="success">
                <AlertHeader>All EU edge nodes healthy</AlertHeader>
                <AlertBody>0 failed probes in the last 60 minutes.</AlertBody>
              </Alert>
            </Box>
          </GridItemCard>
        </div>

        <div key="pods">
          <GridItemCard title="Kubernetes Services" subtitle="Production cluster k8s-prod-01" flush isLocked={grid.isLocked}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell isHeader>Service</TableCell>
                  <TableCell isHeader>Replicas</TableCell>
                  <TableCell isHeader>p95 Latency</TableCell>
                  <TableCell isHeader>RPS</TableCell>
                  <TableCell isHeader>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[
                  { name: "gateway-edge", rep: "12 / 12", lat: "14 ms", rps: "18,420", status: "Healthy", v: "success" as const },
                  { name: "payments-api", rep: "9 / 9", lat: "62 ms", rps: "4,190", status: "Degraded", v: "warning" as const },
                  { name: "billing-worker", rep: "6 / 6", lat: "28 ms", rps: "1,120", status: "Healthy", v: "success" as const },
                  { name: "search-indexer", rep: "4 / 4", lat: "19 ms", rps: "840", status: "Healthy", v: "success" as const },
                ].map((svc) => (
                  <TableRow key={svc.name}>
                    <TableCell><strong>{svc.name}</strong></TableCell>
                    <TableCell className="tabular-nums">{svc.rep}</TableCell>
                    <TableCell className="tabular-nums">{svc.lat}</TableCell>
                    <TableCell className="tabular-nums">{svc.rps}</TableCell>
                    <TableCell>
                      <Badge size="sm" variant={svc.v} pill>{svc.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GridItemCard>
        </div>
      </ResponsiveGridLayout>
    </Box>
  );
};
