import * as React from "react";
import { Award, Briefcase, PhoneCall, Target } from "lucide-react";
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
import { Table, TableBody, TableCell, TableHead, TableRow } from "kalki-ui/table";
import { BarChart, RadialGauge } from "../components/Charts";

const INITIAL_LAYOUTS = {
  lg: [
    { i: "quota", x: 0, y: 0, w: 4, h: 4 },
    { i: "stages", x: 4, y: 0, w: 8, h: 4 },
    { i: "deals", x: 0, y: 4, w: 8, h: 4 },
    { i: "reps", x: 8, y: 4, w: 4, h: 4 },
  ],
  md: [
    { i: "quota", x: 0, y: 0, w: 4, h: 4 },
    { i: "stages", x: 4, y: 0, w: 6, h: 4 },
    { i: "deals", x: 0, y: 4, w: 10, h: 4 },
    { i: "reps", x: 0, y: 8, w: 10, h: 4 },
  ],
  sm: [
    { i: "quota", x: 0, y: 0, w: 6, h: 4 },
    { i: "stages", x: 0, y: 4, w: 6, h: 4 },
    { i: "deals", x: 0, y: 8, w: 6, h: 4 },
    { i: "reps", x: 0, y: 12, w: 6, h: 4 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 10, sm: 6 };

export const Ex12CrmPipeline: React.FC = () => {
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
        rowHeight={56}
        margin={[12, 12]}
        containerPadding={[0, 0]}
        isLocked={grid.isLocked}
        draggableHandle=".kfl-drag-handle"
        onBreakpointChange={grid.onBreakpointChange}
        onLayoutChange={grid.onLayoutChange}
        aria-label="CRM Sales Pipeline Cockpit"
      >
        <div key="quota">
          <GridItemCard title="Q4 Quota Attainment" icon={<Target size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, height: "100%" }}>
              <RadialGauge value={88} label="Closed" color="var(--docs-success)" />
              <Text style={{ margin: 0, fontWeight: 700, fontSize: "0.95rem" }} className="tabular-nums">$1.32M / $1.50M</Text>
              <Text style={{ margin: 0, fontSize: "0.75rem", color: "var(--docs-text-muted)" }}>24 days remaining in quarter</Text>
            </Box>
          </GridItemCard>
        </div>

        <div key="stages">
          <GridItemCard title="Pipeline by Stage" subtitle="Weighted USD ($K)" icon={<Briefcase size={14} />} isLocked={grid.isLocked}>
            <BarChart
              title="Weighted sales pipeline by stage"
              data={[
                { label: "Lead", value: 620 },
                { label: "Qualified", value: 480 },
                { label: "Proposal", value: 340, color: "var(--docs-purple)" },
                { label: "Negotiation", value: 215, color: "var(--docs-warning)" },
                { label: "Closed Won", value: 1320, color: "var(--docs-success)" },
              ]}
              unit="K"
              height={165}
            />
          </GridItemCard>
        </div>

        <div key="deals">
          <GridItemCard title="Top Active Opportunities" icon={<PhoneCall size={14} />} flush isLocked={grid.isLocked}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell isHeader>Account</TableCell>
                  <TableCell isHeader>Stage</TableCell>
                  <TableCell isHeader>Value</TableCell>
                  <TableCell isHeader>Prob.</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[
                  { acct: "Meridian Bank", stage: "Negotiation", val: "$180,000", prob: "85%", v: "success" as const },
                  { acct: "Solstice Health", stage: "Proposal", val: "$96,000", prob: "65%", v: "info" as const },
                  { acct: "Veloce Freight", stage: "Qualified", val: "$142,000", prob: "40%", v: "primary" as const },
                  { acct: "Orbit Robotics", stage: "Negotiation", val: "$210,000", prob: "80%", v: "success" as const },
                ].map((d) => (
                  <TableRow key={d.acct}>
                    <TableCell><strong>{d.acct}</strong></TableCell>
                    <TableCell><Badge size="sm" variant={d.v} pill>{d.stage}</Badge></TableCell>
                    <TableCell className="tabular-nums">{d.val}</TableCell>
                    <TableCell className="tabular-nums">{d.prob}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GridItemCard>
        </div>

        <div key="reps">
          <GridItemCard title="Rep Leaderboard" icon={<Award size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { init: "SK", name: "Sonia Kapoor", amt: "$482K", pct: "112%" },
                { init: "LM", name: "Lucas Meyer", amt: "$394K", pct: "96%" },
                { init: "AR", name: "Amina Rahman", amt: "$312K", pct: "88%" },
              ].map((r) => (
                <Box key={r.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Avatar size="sm"><AvatarFallback>{r.init}</AvatarFallback></Avatar>
                    <Box>
                      <Text style={{ margin: 0, fontWeight: 600, fontSize: "0.84rem" }}>{r.name}</Text>
                      <Text style={{ margin: 0, fontSize: "0.74rem", color: "var(--docs-text-muted)" }} className="tabular-nums">{r.amt} booked</Text>
                    </Box>
                  </Box>
                  <Badge size="sm" variant="success" pill>{r.pct}</Badge>
                </Box>
              ))}
            </Box>
          </GridItemCard>
        </div>
      </ResponsiveGridLayout>
    </Box>
  );
};
