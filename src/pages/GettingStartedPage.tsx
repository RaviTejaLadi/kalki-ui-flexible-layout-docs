import * as React from "react";
import { Alert, AlertBody, AlertHeader, Badge, Box, Div, Heading, Paragraph, Stepper } from "kalki-ui";
import Head from "@/components/Head";
import { CodeBlock } from "../components/CodeBlock";

export const GettingStartedPage: React.FC = () => (
  <Div className="docs-page-enter docs-width py-10 sm:py-14 rounded-none bg-transparent transition-none">
    <Head
      title="Installation"
      description="Install kalki-ui-flexible-layout alongside kalki-ui and build your first responsive workspace."
    />

    <Box className="docs-page-intro max-w-4xl">
      <Badge variant="primary" pill className="mb-3">Guide</Badge>
      <Heading as="h1" className="docs-page-title">Installation &amp; Quick Start</Heading>
      <Paragraph className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
        Install <strong>kalki-ui-flexible-layout</strong> alongside <strong>kalki-ui</strong> and ship a responsive, keyboard-accessible dashboard in minutes.
      </Paragraph>
    </Box>

    <Box className="flex max-w-4xl flex-col gap-6">
      <Alert variant="info">
        <AlertHeader>Zero Tailwind Required</AlertHeader>
        <AlertBody>
          Both <code>kalki-ui/styles.css</code> and <code>kalki-ui-flexible-layout/styles.css</code> ship prebuilt, scoped stylesheets compatible with vanilla CSS, CSS Modules, Tailwind v3, and Tailwind v4.
        </AlertBody>
      </Alert>

      <Stepper>
        <Stepper.Step status="complete" title="1. Install packages">
          <Stepper.Description>Works seamlessly with React 18 and React 19.</Stepper.Description>
          <Box className="mt-3">
            <CodeBlock title="terminal" language="bash" code="npm install kalki-ui-flexible-layout kalki-ui" />
          </Box>
        </Stepper.Step>

        <Stepper.Step step="2" status="current" title="2. Import prebuilt stylesheets once at your root">
          <Stepper.Description>Toggle the .dark class on &lt;html&gt; for automatic dark mode.</Stepper.Description>
          <Box className="mt-3">
            <CodeBlock
              title="src/main.tsx"
              language="tsx"
              code={`import "kalki-ui/styles.css";\nimport "kalki-ui-flexible-layout/styles.css";`}
            />
          </Box>
        </Stepper.Step>

        <Stepper.Step step="3" title="3. Compose a responsive grid with full user control">
          <Stepper.Description>
            Pair <code>useGridLayout</code> with <code>GridToolbar</code> and <code>GridItemCard</code> for undo/redo, lock mode, localStorage persistence, and keyboard navigation.
          </Stepper.Description>
          <Box className="mt-3">
            <CodeBlock
              title="Dashboard.tsx"
              language="tsx"
              code={`import { ResponsiveGridLayout, GridItemCard, GridToolbar, useGridLayout } from "kalki-ui-flexible-layout";

export function Dashboard() {
  const grid = useGridLayout({
    initialLayouts: {
      lg: [
        { i: "revenue", x: 0, y: 0, w: 6, h: 3, minW: 3, minH: 2 },
        { i: "users", x: 6, y: 0, w: 6, h: 3, minW: 3, minH: 2 },
      ],
    },
    storageKey: "dashboard-layouts-v1",
  });

  return (
    <div className="kalki-ui">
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
        <div key="revenue"><GridItemCard title="Revenue">$148.2K</GridItemCard></div>
        <div key="users"><GridItemCard title="Active Users">4,892</GridItemCard></div>
      </ResponsiveGridLayout>
    </div>
  );
}`}
            />
          </Box>
        </Stepper.Step>

        <Stepper.Step step="4" title="4. Programmatic Imperative Ref Control">
          <Stepper.Description>
            Attach a ref typed with <code>GridLayoutHandle</code> to inspect, move, resize, compact, or scroll to any widget programmatically.
          </Stepper.Description>
          <Box className="mt-3">
            <CodeBlock
              title="imperative-control.tsx"
              language="tsx"
              code={`const gridRef = useRef<GridLayoutHandle>(null);\ngridRef.current?.moveItemBy("revenue", 2, 0);\ngridRef.current?.resizeItemBy("revenue", 1, 1);\ngridRef.current?.compact();`}
            />
          </Box>
        </Stepper.Step>
      </Stepper>
    </Box>
  </Div>
);
export default GettingStartedPage;
