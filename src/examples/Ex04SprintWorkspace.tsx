import * as React from "react";
import { useState } from "react";
import { CheckSquare, Flag, TrendingUp, Users } from "lucide-react";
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
import { Stepper } from "kalki-ui/stepper";
import { ToggleGroup, ToggleGroupItem } from "kalki-ui/toggle";
import { Table, TableBody, TableCell, TableHead, TableRow } from "kalki-ui/table";
import { BarChart } from "../components/Charts";

const INITIAL_LAYOUTS = {
  lg: [
    { i: "velocity", x: 0, y: 0, w: 6, h: 4, minW: 4, minH: 3 },
    { i: "milestones", x: 6, y: 0, w: 6, h: 4, minW: 4, minH: 3 },
    { i: "tasks", x: 0, y: 4, w: 8, h: 5, minW: 4, minH: 3 },
    { i: "team", x: 8, y: 4, w: 4, h: 5, minW: 3, minH: 3 },
  ],
  md: [
    { i: "velocity", x: 0, y: 0, w: 5, h: 4 },
    { i: "milestones", x: 5, y: 0, w: 5, h: 4 },
    { i: "tasks", x: 0, y: 4, w: 10, h: 5 },
    { i: "team", x: 0, y: 9, w: 10, h: 4 },
  ],
  sm: [
    { i: "velocity", x: 0, y: 0, w: 6, h: 4 },
    { i: "milestones", x: 0, y: 4, w: 6, h: 4 },
    { i: "tasks", x: 0, y: 8, w: 6, h: 5 },
    { i: "team", x: 0, y: 13, w: 6, h: 4 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 10, sm: 6 };

const TASKS = [
  { id: "KAL-104", title: "Ship keyboard Arrow resize support", status: "Done", pts: 5, owner: "RT" },
  { id: "KAL-109", title: "Refactor compaction early-exit guard", status: "Done", pts: 3, owner: "AK" },
  { id: "KAL-112", title: "Publish ESM + CJS + d.ts bundle", status: "Review", pts: 5, owner: "MS" },
  { id: "KAL-118", title: "Build 15 real-world docs examples", status: "In Progress", pts: 8, owner: "RT" },
  { id: "KAL-124", title: "Verify coarse pointer touch targets", status: "Backlog", pts: 2, owner: "JP" },
];

export const Ex04SprintWorkspace: React.FC = () => {
  const [filter, setFilter] = useState("All");
  const grid = useGridLayout({
    initialLayouts: INITIAL_LAYOUTS,
    breakpoints: BREAKPOINTS,
    cols: COLS,
    defaultBreakpoint: "lg",
  });

  const visibleTasks =
    filter === "All" ? TASKS : TASKS.filter((t) => t.status === filter);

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
        rowHeight={62}
        margin={[12, 12]}
        containerPadding={[0, 0]}
        isLocked={grid.isLocked}
        draggableHandle=".kfl-drag-handle"
        onBreakpointChange={grid.onBreakpointChange}
        onLayoutChange={grid.onLayoutChange}
        aria-label="Project Sprint Workspace"
      >
        <div key="velocity">
          <GridItemCard title="Sprint Velocity" subtitle="Story points completed" icon={<TrendingUp size={14} />} isLocked={grid.isLocked}>
            <BarChart
              title="Velocity across the last 6 sprints"
              data={[
                { label: "S19", value: 34 },
                { label: "S20", value: 39 },
                { label: "S21", value: 36 },
                { label: "S22", value: 44 },
                { label: "S23", value: 42 },
                { label: "S24", value: 49, color: "var(--docs-success)" },
              ]}
              unit=" pts"
              height={165}
            />
          </GridItemCard>
        </div>

        <div key="milestones">
          <GridItemCard title="Release Milestones" subtitle="v1.0.0 Launch Train" icon={<Flag size={14} />} isLocked={grid.isLocked}>
            <Stepper>
              <Stepper.Step status="complete" title="Core Engine Audit">
                <Stepper.Description>Eliminated eval, NaN constraints, and compaction bugs.</Stepper.Description>
              </Stepper.Step>
              <Stepper.Step status="complete" title="Kalki UI Primitives">
                <Stepper.Description>Composed cards, toolbar, palette, and empty state.</Stepper.Description>
              </Stepper.Step>
              <Stepper.Step status="current" step="3" title="Documentation & Release">
                <Stepper.Description>15 live examples with playground and API tables.</Stepper.Description>
              </Stepper.Step>
            </Stepper>
          </GridItemCard>
        </div>

        <div key="tasks">
          <GridItemCard
            title="Sprint 24 Backlog"
            icon={<CheckSquare size={14} />}
            isLocked={grid.isLocked}
            headerActions={
              <ToggleGroup
                type="single"
                size="sm"
                value={[filter]}
                onValueChange={(v) => v[0] && setFilter(v[0])}
                aria-label="Filter sprint tasks by status"
              >
                <ToggleGroupItem value="All">All</ToggleGroupItem>
                <ToggleGroupItem value="Done">Done</ToggleGroupItem>
                <ToggleGroupItem value="In Progress">Active</ToggleGroupItem>
              </ToggleGroup>
            }
            flush
          >
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell isHeader>Key</TableCell>
                  <TableCell isHeader>Task</TableCell>
                  <TableCell isHeader>Status</TableCell>
                  <TableCell isHeader>Pts</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {visibleTasks.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="tabular-nums"><strong>{t.id}</strong></TableCell>
                    <TableCell>{t.title}</TableCell>
                    <TableCell>
                      <Badge
                        size="sm"
                        pill
                        variant={
                          t.status === "Done"
                            ? "success"
                            : t.status === "In Progress"
                              ? "primary"
                              : t.status === "Review"
                                ? "info"
                                : "secondary"
                        }
                      >
                        {t.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="tabular-nums">{t.pts}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GridItemCard>
        </div>

        <div key="team">
          <GridItemCard title="Team Capacity" icon={<Users size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { initials: "RT", name: "Ravi Teja", role: "Lead Engineer", load: "85%", variant: "primary" as const },
                { initials: "AK", name: "Ananya K.", role: "Design Systems", load: "70%", variant: "success" as const },
                { initials: "MS", name: "Marco Silva", role: "Release Eng", load: "60%", variant: "info" as const },
                { initials: "JP", name: "Jina Park", role: "Accessibility QA", load: "90%", variant: "warning" as const },
              ].map((m) => (
                <Box key={m.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <Box style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Avatar size="sm">
                      <AvatarFallback>{m.initials}</AvatarFallback>
                    </Avatar>
                    <Box>
                      <Text style={{ margin: 0, fontWeight: 600, fontSize: "0.84rem" }}>{m.name}</Text>
                      <Text style={{ margin: 0, fontSize: "0.72rem", color: "var(--docs-text-muted)" }}>{m.role}</Text>
                    </Box>
                  </Box>
                  <Badge size="sm" variant={m.variant} pill>{m.load}</Badge>
                </Box>
              ))}
            </Box>
          </GridItemCard>
        </div>
      </ResponsiveGridLayout>
    </Box>
  );
};
