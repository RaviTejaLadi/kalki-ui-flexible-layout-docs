import * as React from "react";
import { Badge, Box, Card, Div, Heading, Paragraph, Tab, Tabs, Table, TableBody, TableCell, TableHead, TableRow } from "kalki-ui";
import Head from "@/components/Head";

const CORE_PROPS = [
  { name: "width", type: "number", def: "required", desc: "Container width in pixels (auto-provided by ResponsiveGridLayout / WidthProvider)." },
  { name: "cols", type: "number", def: "12", desc: "Number of horizontal grid columns." },
  { name: "rowHeight", type: "number", def: "100", desc: "Pixel height of a single row unit." },
  { name: "margin", type: "[number, number]", def: "[12, 12]", desc: "Horizontal and vertical gap between grid items in pixels." },
  { name: "containerPadding", type: "[number, number] | null", def: "margin", desc: "Outer padding inside container; supports [0, 0] safely." },
  { name: "compactType", type: '"vertical" | "horizontal" | null', def: '"vertical"', desc: "Compaction direction or null for free placement." },
  { name: "isDraggable", type: "boolean", def: "true", desc: "Enable dragging across grid items." },
  { name: "isResizable", type: "boolean", def: "true", desc: "Enable resizing across grid items." },
  { name: "isDroppable", type: "boolean", def: "false", desc: "Accept external drag-and-drop items onto the grid." },
  { name: "isLocked", type: "boolean", def: "false", desc: "Globally freeze drag, resize, drop, and keyboard edits." },
  { name: "isBounded", type: "boolean", def: "false", desc: "Clamp dragged items inside container padding bounds." },
  { name: "isRTL", type: "boolean", def: "false", desc: "Mirror X coordinates and Arrow key directions for RTL." },
  { name: "preventCollision", type: "boolean", def: "false", desc: "Stop items from pushing neighbors on drag/resize." },
  { name: "allowOverlap", type: "boolean", def: "false", desc: "Allow items to layer freely on top of each other." },
  { name: "resizeHandles", type: "ResizeHandleAxis[]", def: '["se"]', desc: 'Any subset of "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw".' },
  { name: "resizeHandleVariant", type: '"corner" | "pill" | "minimal" | "macos"', def: '"corner"', desc: "Built-in Kalki resize handle visual preset." },
  { name: "showGridLines", type: 'boolean | "never" | "dragging" | "always"', def: '"never"', desc: "Render subtle snap-grid guide lines." },
  { name: "enableKeyboard", type: "boolean", def: "true", desc: "Enable Arrow move and Shift+Arrow resize." },
  { name: "enableLiveRegion", type: "boolean", def: "true", desc: "Announce drag/resize/drop actions via aria-live." },
  { name: "minHeight", type: "number", def: "0", desc: "Minimum container height (useful for empty drop zones)." },
];

const ITEM_PROPS = [
  { name: "i", type: "string", def: "required", desc: "Unique identifier matching the child's React key." },
  { name: "x, y, w, h", type: "number", def: "required", desc: "0-based grid coordinates and column/row spans." },
  { name: "minW / maxW", type: "number", def: "1 / cols", desc: "Minimum and maximum column spans (NaN-safe)." },
  { name: "minH / maxH", type: "number", def: "1 / maxRows", desc: "Minimum and maximum row spans (NaN-safe)." },
  { name: "aspectRatio", type: "number", def: "undefined", desc: "Optional w / h ratio preserved while resizing." },
  { name: "static", type: "boolean", def: "false", desc: "Pins item in place; neighbors route around it." },
  { name: "isDraggable / isResizable", type: "boolean | null", def: "inherit", desc: "Per-item interaction overrides." },
  { name: "resizeHandles", type: "ResizeHandleAxis[]", def: "inherit", desc: "Per-item resize handle overrides." },
  { name: "metadata", type: "Record<string, unknown>", def: "undefined", desc: "Custom payload preserved across clones & JSON serialization." },
];

const HOOK_API = [
  { name: "layouts / currentLayout", type: "Record<T, LayoutItem[]>", desc: "Active multi-breakpoint state and resolved active array." },
  { name: "breakpoint / cols", type: "T / number", desc: "Current active breakpoint and column count." },
  { name: "isLocked / setIsLocked", type: "boolean / Dispatch", desc: "Global read-only freeze toggle." },
  { name: "undo / redo / canUndo / canRedo", type: "functions / boolean", desc: "Built-in bounded history stack (default 40 steps)." },
  { name: "addItem / removeItem / duplicateItem", type: "functions", desc: "Safe multi-breakpoint CRUD helpers." },
  { name: "updateItem / toggleStatic", type: "functions", desc: "Patch per-item constraints or pin state." },
  { name: "moveItemBy / resizeItemBy", type: "functions", desc: "Programmatic delta adjustments respecting bounds." },
  { name: "compactCurrent / autoArrange / resetLayouts", type: "functions", desc: "Instant re-layout, uniform grid tiling, or restore defaults." },
  { name: "exportJSON / importJSON", type: "functions", desc: "Versioned JSON serializer & strict validating parser." },
];

const renderPropTable = (rows: { name: string; type: string; def?: string; desc: string }[]) => (
  <Card className="docs-api-card overflow-hidden">
    <Div className="docs-api-table overflow-x-auto bg-transparent">
      <Table>
        <TableHead>
          <TableRow>
            <TableCell isHeader>Name</TableCell>
            <TableCell isHeader>Type</TableCell>
            {rows[0]?.def !== undefined ? <TableCell isHeader>Default</TableCell> : null}
            <TableCell isHeader>Description</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.name}>
              <TableCell><code>{r.name}</code></TableCell>
              <TableCell style={{ color: "var(--docs-accent)", fontSize: "0.78rem" }}><code>{r.type}</code></TableCell>
              {r.def !== undefined ? <TableCell style={{ fontSize: "0.78rem" }}><code>{r.def}</code></TableCell> : null}
              <TableCell className="text-muted-foreground">{r.desc}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Div>
  </Card>
);

export const ApiReferencePage: React.FC = () => (
  <Div className="docs-page-enter docs-width py-10 sm:py-14 rounded-none bg-transparent transition-none">
    <Head title="API Reference" description="Complete props, LayoutItem schema, and hook reference for kalki-ui-flexible-layout." />

    <Box className="docs-page-intro">
      <Badge variant="primary" pill className="mb-3">Reference</Badge>
      <Heading as="h1" className="docs-page-title">API Reference</Heading>
      <Paragraph className="mt-2 text-sm text-muted-foreground sm:text-base">
        Complete TypeScript-first props, layout item options, hooks, and Kalki UI composition exports.
      </Paragraph>
    </Box>

    <Tabs size="sm" aria-label="API Reference sections">
      <Tab value="core" label="ReactGridLayout Props">
        <Box className="mt-4">{renderPropTable(CORE_PROPS)}</Box>
      </Tab>
      <Tab value="item" label="LayoutItem Schema">
        <Box className="mt-4">{renderPropTable(ITEM_PROPS)}</Box>
      </Tab>
      <Tab value="hook" label="useGridLayout Hook">
        <Box className="mt-4">{renderPropTable(HOOK_API)}</Box>
      </Tab>
    </Tabs>
  </Div>
);
export default ApiReferencePage;
