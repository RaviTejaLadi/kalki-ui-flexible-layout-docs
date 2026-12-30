import * as React from "react";
import { Activity, HeartPulse, Pill, Stethoscope, Thermometer } from "lucide-react";
import {
  GridItemCard,
  GridToolbar,
  ResponsiveGridLayout,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import { Box } from "kalki-ui/box";
import { Badge } from "kalki-ui/badge";
import { Text } from "kalki-ui/text";
import { Avatar, AvatarFallback } from "kalki-ui/avatar";
import { Alert, AlertBody, AlertHeader } from "kalki-ui/alert";
import { Table, TableBody, TableCell, TableHead, TableRow } from "kalki-ui/table";
import { Sparkline } from "../components/Charts";

const INITIAL_LAYOUTS = {
  lg: [
    { i: "hr", x: 0, y: 0, w: 3, h: 3 },
    { i: "spo2", x: 3, y: 0, w: 3, h: 3 },
    { i: "bp", x: 6, y: 0, w: 3, h: 3 },
    { i: "temp", x: 9, y: 0, w: 3, h: 3 },
    { i: "meds", x: 0, y: 3, w: 8, h: 4, minW: 4, minH: 3 },
    { i: "triage", x: 8, y: 3, w: 4, h: 4, minW: 3, minH: 3 },
    { i: "care-team", x: 0, y: 7, w: 12, h: 2 },
  ],
  md: [
    { i: "hr", x: 0, y: 0, w: 5, h: 3 },
    { i: "spo2", x: 5, y: 0, w: 5, h: 3 },
    { i: "bp", x: 0, y: 3, w: 5, h: 3 },
    { i: "temp", x: 5, y: 3, w: 5, h: 3 },
    { i: "meds", x: 0, y: 6, w: 10, h: 4 },
    { i: "triage", x: 0, y: 10, w: 10, h: 3 },
    { i: "care-team", x: 0, y: 13, w: 10, h: 2 },
  ],
  sm: [
    { i: "hr", x: 0, y: 0, w: 3, h: 3 },
    { i: "spo2", x: 3, y: 0, w: 3, h: 3 },
    { i: "bp", x: 0, y: 3, w: 3, h: 3 },
    { i: "temp", x: 3, y: 3, w: 3, h: 3 },
    { i: "meds", x: 0, y: 6, w: 6, h: 4 },
    { i: "triage", x: 0, y: 10, w: 6, h: 3 },
    { i: "care-team", x: 0, y: 13, w: 6, h: 3 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 10, sm: 6 };

export const Ex10HealthcareMonitor: React.FC = () => {
  const grid = useGridLayout({
    initialLayouts: INITIAL_LAYOUTS,
    breakpoints: BREAKPOINTS,
    cols: COLS,
    defaultBreakpoint: "lg",
  });

  const vitals = [
    { id: "hr", title: "Heart Rate", value: "74 bpm", status: "Normal", variant: "success" as const, icon: <HeartPulse size={14} />, data: [72, 74, 73, 76, 72, 75, 74], color: "var(--docs-success)" },
    { id: "spo2", title: "SpO2", value: "98%", status: "Stable", variant: "info" as const, icon: <Activity size={14} />, data: [97, 98, 98, 97, 98, 99, 98], color: "var(--docs-accent)" },
    { id: "bp", title: "Blood Pressure", value: "118/76", status: "Optimal", variant: "success" as const, icon: <Stethoscope size={14} />, data: [122, 120, 119, 121, 118, 117, 118], color: "var(--docs-purple)" },
    { id: "temp", title: "Temperature", value: "36.8°C", status: "Normal", variant: "secondary" as const, icon: <Thermometer size={14} />, data: [36.9, 36.8, 36.8, 36.7, 36.8, 36.9, 36.8], color: "var(--docs-warning)" },
  ];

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
        rowHeight={56}
        margin={[12, 12]}
        containerPadding={[0, 0]}
        isLocked={grid.isLocked}
        draggableHandle=".kfl-drag-handle"
        onBreakpointChange={grid.onBreakpointChange}
        onLayoutChange={grid.onLayoutChange}
        aria-label="Clinical Patient Monitoring Board"
      >
        {vitals.map((v) => (
          <div key={v.id}>
            <GridItemCard title={v.title} icon={v.icon} badge={v.status} badgeVariant={v.variant} isLocked={grid.isLocked}>
              <Box style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", gap: 6 }}>
                <span className="docs-kpi-value">{v.value}</span>
                <Sparkline data={v.data} color={v.color} height={36} title={`${v.title} reading trend`} />
              </Box>
            </GridItemCard>
          </div>
        ))}

        <div key="meds">
          <GridItemCard title="Medication Schedule · Room 408" icon={<Pill size={14} />} flush isLocked={grid.isLocked}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell isHeader>Medication</TableCell>
                  <TableCell isHeader>Dosage</TableCell>
                  <TableCell isHeader>Next Due</TableCell>
                  <TableCell isHeader>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[
                  { med: "Amoxicillin", dose: "500 mg Oral", due: "14:00", state: "Administered", v: "success" as const },
                  { med: "Saline IV Drip", dose: "100 mL/hr", due: "Continuous", state: "Active", v: "info" as const },
                  { med: "Acetaminophen", dose: "325 mg Oral", due: "18:00", state: "Scheduled", v: "secondary" as const },
                ].map((m) => (
                  <TableRow key={m.med}>
                    <TableCell><strong>{m.med}</strong></TableCell>
                    <TableCell>{m.dose}</TableCell>
                    <TableCell className="tabular-nums">{m.due}</TableCell>
                    <TableCell><Badge size="sm" variant={m.v} pill>{m.state}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GridItemCard>
        </div>

        <div key="triage">
          <GridItemCard title="Clinical Notes" isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Alert variant="info">
                <AlertHeader>Morning Rounds Complete</AlertHeader>
                <AlertBody>Labs returned within nominal range. Discharge review scheduled Friday.</AlertBody>
              </Alert>
              <Alert variant="success">
                <AlertHeader>All Monitors Connected</AlertHeader>
                <AlertBody>Telemetry signal strong across all 4 bedside sensors.</AlertBody>
              </Alert>
            </Box>
          </GridItemCard>
        </div>

        <div key="care-team">
          <GridItemCard title="Assigned Care Team" isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexWrap: "wrap", gap: 18 }}>
              {[
                { init: "SN", name: "Dr. S. Nair", role: "Attending Physician" },
                { init: "ER", name: "RN E. Rivera", role: "Charge Nurse" },
                { init: "DM", name: "D. Mehta", role: "Clinical Pharmacist" },
              ].map((p) => (
                <Box key={p.name} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Avatar size="sm"><AvatarFallback>{p.init}</AvatarFallback></Avatar>
                  <Box>
                    <Text style={{ margin: 0, fontWeight: 600, fontSize: "0.82rem" }}>{p.name}</Text>
                    <Text style={{ margin: 0, fontSize: "0.72rem", color: "var(--docs-text-muted)" }}>{p.role}</Text>
                  </Box>
                </Box>
              ))}
            </Box>
          </GridItemCard>
        </div>
      </ResponsiveGridLayout>
    </Box>
  );
};
