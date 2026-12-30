import * as React from "react";
import { BookOpen, Calendar, GraduationCap, Megaphone } from "lucide-react";
import {
  GridItemCard,
  GridToolbar,
  ResponsiveGridLayout,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import { Box } from "kalki-ui/box";
import { Badge } from "kalki-ui/badge";
import { Text } from "kalki-ui/text";
import { Alert, AlertBody, AlertHeader } from "kalki-ui/alert";
import { Table, TableBody, TableCell, TableHead, TableRow } from "kalki-ui/table";
import { BarChart, RadialGauge } from "../components/Charts";

const INITIAL_LAYOUTS = {
  lg: [
    { i: "progress", x: 0, y: 0, w: 4, h: 4 },
    { i: "grades", x: 4, y: 0, w: 8, h: 4 },
    { i: "assignments", x: 0, y: 4, w: 7, h: 4 },
    { i: "notice", x: 7, y: 4, w: 5, h: 4 },
  ],
  md: [
    { i: "progress", x: 0, y: 0, w: 5, h: 4 },
    { i: "grades", x: 5, y: 0, w: 5, h: 4 },
    { i: "assignments", x: 0, y: 4, w: 10, h: 4 },
    { i: "notice", x: 0, y: 8, w: 10, h: 3 },
  ],
  sm: [
    { i: "progress", x: 0, y: 0, w: 6, h: 4 },
    { i: "grades", x: 0, y: 4, w: 6, h: 4 },
    { i: "assignments", x: 0, y: 8, w: 6, h: 4 },
    { i: "notice", x: 0, y: 12, w: 6, h: 3 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 10, sm: 6 };

export const Ex13LmsPortal: React.FC = () => {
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
        aria-label="Academic LMS Course Portal"
      >
        <div key="progress">
          <GridItemCard title="Term Completion" icon={<GraduationCap size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6, height: "100%" }}>
              <RadialGauge value={74} label="Credits" color="var(--docs-accent)" />
              <Text style={{ margin: 0, fontWeight: 600, fontSize: "0.86rem" }}>15 / 20 modules done</Text>
              <Badge size="sm" variant="primary" pill>Dean’s List Track · GPA 3.86</Badge>
            </Box>
          </GridItemCard>
        </div>

        <div key="grades">
          <GridItemCard title="Course Score Breakdown" icon={<BookOpen size={14} />} isLocked={grid.isLocked}>
            <BarChart
              title="Scores across enrolled courses"
              data={[
                { label: "Algorithms", value: 94, color: "var(--docs-success)" },
                { label: "Systems", value: 88, color: "var(--docs-accent)" },
                { label: "HCI Design", value: 96, color: "var(--docs-purple)" },
                { label: "Databases", value: 84, color: "var(--docs-warning)" },
                { label: "Graphics", value: 91, color: "var(--docs-accent)" },
              ]}
              unit="%"
              height={165}
            />
          </GridItemCard>
        </div>

        <div key="assignments">
          <GridItemCard title="Upcoming Deadlines" icon={<Calendar size={14} />} flush isLocked={grid.isLocked}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell isHeader>Course</TableCell>
                  <TableCell isHeader>Deliverable</TableCell>
                  <TableCell isHeader>Due</TableCell>
                  <TableCell isHeader>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[
                  { c: "HCI-302", d: "Accessible Grid Prototype", due: "Tomorrow", s: "In Review", v: "info" as const },
                  { c: "CS-401", d: "B-Tree Indexing Lab", due: "Fri 17:00", s: "Pending", v: "warning" as const },
                  { c: "CS-310", d: "Consensus Paper Summary", due: "Mon 09:00", s: "Submitted", v: "success" as const },
                ].map((a) => (
                  <TableRow key={a.d}>
                    <TableCell><strong>{a.c}</strong></TableCell>
                    <TableCell>{a.d}</TableCell>
                    <TableCell className="tabular-nums">{a.due}</TableCell>
                    <TableCell><Badge size="sm" variant={a.v} pill>{a.s}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GridItemCard>
        </div>

        <div key="notice">
          <GridItemCard title="Announcements" icon={<Megaphone size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Alert variant="info">
                <AlertHeader>Design Critique Moved to Studio B</AlertHeader>
                <AlertBody>Bring laptop prototypes ready for live responsive resizing demos.</AlertBody>
              </Alert>
              <Alert variant="success">
                <AlertHeader>Lab 3 Grades Published</AlertHeader>
                <AlertBody>Class median score reached 89%.</AlertBody>
              </Alert>
            </Box>
          </GridItemCard>
        </div>
      </ResponsiveGridLayout>
    </Box>
  );
};
