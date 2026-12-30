import * as React from "react";
import { useState } from "react";
import { Download, Plus, Redo2, RotateCcw, Undo2, Upload } from "lucide-react";
import {
  GridItemCard,
  ResponsiveReactGridLayout,
  useContainerWidth,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import type {
  CompactType,
  ResizeHandleAxis,
  ResizeHandleVariant,
} from "kalki-ui-flexible-layout";
import {
  Alert,
  AlertBody,
  Badge,
  Box,
  Button,
  ButtonIcon,
  ButtonText,
  Div,
  Heading,
  JsonViewer,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  ModalTitle,
  Paragraph,
  Text,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
} from "kalki-ui";
import { Slider } from "kalki-ui/slider";
import Head from "@/components/Head";

const ALL_HANDLES: ResizeHandleAxis[] = ["n", "s", "e", "w", "ne", "nw", "se", "sw"];

const INITIAL_LAYOUTS = {
  lg: [
    { i: "w-1", x: 0, y: 0, w: 4, h: 3, minW: 2, minH: 2 },
    { i: "w-2", x: 4, y: 0, w: 4, h: 3, minW: 2, minH: 2 },
    { i: "w-3", x: 8, y: 0, w: 4, h: 3, static: true },
    { i: "w-4", x: 0, y: 3, w: 6, h: 3, minW: 2, minH: 2 },
    { i: "w-5", x: 6, y: 3, w: 6, h: 3, minW: 2, minH: 2 },
  ],
  md: [
    { i: "w-1", x: 0, y: 0, w: 5, h: 3 },
    { i: "w-2", x: 5, y: 0, w: 5, h: 3 },
    { i: "w-3", x: 0, y: 3, w: 10, h: 3, static: true },
    { i: "w-4", x: 0, y: 6, w: 5, h: 3 },
    { i: "w-5", x: 5, y: 6, w: 5, h: 3 },
  ],
  sm: [
    { i: "w-1", x: 0, y: 0, w: 3, h: 3 },
    { i: "w-2", x: 3, y: 0, w: 3, h: 3 },
    { i: "w-3", x: 0, y: 3, w: 6, h: 3, static: true },
    { i: "w-4", x: 0, y: 6, w: 6, h: 3 },
    { i: "w-5", x: 0, y: 9, w: 6, h: 3 },
  ],
};

const BREAKPOINTS = { lg: 1000, md: 680, sm: 0 };

export const PlaygroundPage: React.FC = () => {
  const { containerRef, width: measuredWidth } = useContainerWidth<HTMLDivElement>();

  const [colsLg, setColsLg] = useState(12);
  const [rowHeight, setRowHeight] = useState(66);
  const [marginPx, setMarginPx] = useState(12);
  const [paddingPx, setPaddingPx] = useState(8);
  const [compactMode, setCompactMode] = useState<CompactType>("vertical");
  const [isDraggable, setIsDraggable] = useState(true);
  const [isResizable, setIsResizable] = useState(true);
  const [isBounded, setIsBounded] = useState(false);
  const [preventCollision, setPreventCollision] = useState(false);
  const [allowOverlap, setAllowOverlap] = useState(false);
  const [isRTL, setIsRTL] = useState(false);
  const [showGuides, setShowGuides] = useState(true);
  const [allHandles, setAllHandles] = useState(false);
  const [handleVariant, setHandleVariant] = useState<ResizeHandleVariant>("macos");
  const [simWidth, setSimWidth] = useState<number | "auto">("auto");
  const [logs, setLogs] = useState<string[]>(["Playground ready. Drag, resize, or press Arrow keys."]);
  const [jsonModalOpen, setJsonModalOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState<string | null>(null);
  const [nextNum, setNextNum] = useState(6);

  const colsMap = { lg: colsLg, md: Math.max(4, colsLg - 2), sm: Math.min(6, colsLg) };

  const grid = useGridLayout({
    initialLayouts: INITIAL_LAYOUTS,
    breakpoints: BREAKPOINTS,
    cols: colsMap,
    defaultBreakpoint: "lg",
    compactType: compactMode,
  });

  const pushLog = (msg: string) =>
    setLogs((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 6));

  const effectiveWidth =
    simWidth === "auto" ? Math.max(280, measuredWidth - 24) : simWidth - 20;

  return (
    <Div className="docs-page-enter docs-width py-10 sm:py-14 rounded-none bg-transparent transition-none">
      <Head
        title="Playground"
        description="Interactive full-control workbench for kalki-ui-flexible-layout using kalki-ui Slider controls."
      />

      <Box className="docs-page-intro">
        <Box className="flex flex-wrap items-end justify-between gap-4">
          <Box className="flex flex-col gap-2">
            <Badge variant="primary" pill style={{ width: "fit-content" }}>
              Interactive Workbench
            </Badge>
            <Heading as="h1" className="docs-page-title">
              Full Control Playground
            </Heading>
            <Paragraph className="max-w-2xl text-sm text-muted-foreground sm:text-base">
              Tune every prop live with native <strong>kalki-ui/slider</strong> controls — columns, row height, margins, compaction, overlap, RTL, handle styles, viewport width, and JSON import/export.
            </Paragraph>
          </Box>

          <Box className="flex flex-wrap gap-2">
            <Button size="xs" variant="outline" disabled={!grid.canUndo} onClick={grid.undo}>
              <ButtonIcon><Undo2 size={13} /></ButtonIcon>
              <ButtonText>Undo</ButtonText>
            </Button>
            <Button size="xs" variant="outline" disabled={!grid.canRedo} onClick={grid.redo}>
              <ButtonIcon><Redo2 size={13} /></ButtonIcon>
              <ButtonText>Redo</ButtonText>
            </Button>
            <Button
              size="xs"
              variant="outline"
              onClick={() => {
                setImportText(grid.exportJSON());
                setImportError(null);
                setJsonModalOpen(true);
              }}
            >
              <ButtonIcon><Download size={13} /></ButtonIcon>
              <ButtonText>JSON</ButtonText>
            </Button>
            <Button
              size="xs"
              variant="ghost"
              onClick={() => {
                grid.resetLayouts();
                pushLog("Reset layout");
              }}
            >
              <ButtonIcon><RotateCcw size={13} /></ButtonIcon>
              <ButtonText>Reset</ButtonText>
            </Button>
            <Button
              size="xs"
              variant="primary"
              onClick={() => {
                const id = `w-${nextNum}`;
                setNextNum((n) => n + 1);
                grid.addItem({ i: id, w: 3, h: 2, minW: 2, minH: 2 });
                pushLog(`Added widget ${id}`);
              }}
            >
              <ButtonIcon><Plus size={13} /></ButtonIcon>
              <ButtonText>Add Widget</ButtonText>
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Controls Panel powered exclusively by kalki-ui Slider & Toggle */}
      <Box className="docs-panel mb-6 flex flex-col gap-5 p-5">
        <Box className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Slider
            label="Columns (lg)"
            min={6}
            max={16}
            step={1}
            value={colsLg}
            onValueChange={setColsLg}
            showValue
            size="sm"
          />
          <Slider
            label="Row Height"
            min={36}
            max={100}
            step={2}
            value={rowHeight}
            onValueChange={setRowHeight}
            showValue
            formatValue={(v) => `${v}px`}
            size="sm"
          />
          <Slider
            label="Gap / Margin"
            min={0}
            max={28}
            step={2}
            value={marginPx}
            onValueChange={setMarginPx}
            showValue
            formatValue={(v) => `${v}px`}
            size="sm"
          />
          <Slider
            label="Padding"
            min={0}
            max={28}
            step={2}
            value={paddingPx}
            onValueChange={setPaddingPx}
            showValue
            formatValue={(v) => `${v}px`}
            size="sm"
          />
        </Box>

        <hr className="docs-divider" />

        <Box className="flex flex-wrap items-center gap-3">
          <ToggleGroup
            type="single"
            size="sm"
            value={[compactMode === null ? "free" : compactMode]}
            onValueChange={(v) =>
              v[0] && setCompactMode(v[0] === "free" ? null : (v[0] as CompactType))
            }
            aria-label="Compaction mode"
          >
            <ToggleGroupItem value="vertical">Vertical</ToggleGroupItem>
            <ToggleGroupItem value="horizontal">Horizontal</ToggleGroupItem>
            <ToggleGroupItem value="free">Free</ToggleGroupItem>
          </ToggleGroup>

          <ToggleGroup
            type="single"
            size="sm"
            value={[handleVariant]}
            onValueChange={(v) => v[0] && setHandleVariant(v[0] as ResizeHandleVariant)}
            aria-label="Resize handle style"
          >
            <ToggleGroupItem value="macos">macOS</ToggleGroupItem>
            <ToggleGroupItem value="corner">Corner</ToggleGroupItem>
            <ToggleGroupItem value="pill">Pill</ToggleGroupItem>
            <ToggleGroupItem value="minimal">Minimal</ToggleGroupItem>
          </ToggleGroup>

          <ToggleGroup
            type="single"
            size="sm"
            value={[String(simWidth)]}
            onValueChange={(v) =>
              v[0] && setSimWidth(v[0] === "auto" ? "auto" : Number(v[0]))
            }
            aria-label="Viewport simulator width"
          >
            <ToggleGroupItem value="auto">Auto</ToggleGroupItem>
            <ToggleGroupItem value="1040">Desktop</ToggleGroupItem>
            <ToggleGroupItem value="720">Tablet</ToggleGroupItem>
            <ToggleGroupItem value="380">Mobile</ToggleGroupItem>
          </ToggleGroup>
        </Box>

        <Box className="flex flex-wrap gap-2">
          <Toggle size="sm" variant="outline" pressed={isDraggable} onPressedChange={setIsDraggable}>
            Draggable
          </Toggle>
          <Toggle size="sm" variant="outline" pressed={isResizable} onPressedChange={setIsResizable}>
            Resizable
          </Toggle>
          <Toggle size="sm" variant="outline" pressed={grid.isLocked} onPressedChange={grid.setIsLocked}>
            Lock All
          </Toggle>
          <Toggle size="sm" variant="outline" pressed={isBounded} onPressedChange={setIsBounded}>
            Bounded
          </Toggle>
          <Toggle size="sm" variant="outline" pressed={preventCollision} onPressedChange={setPreventCollision}>
            No Collision
          </Toggle>
          <Toggle size="sm" variant="outline" pressed={allowOverlap} onPressedChange={setAllowOverlap}>
            Allow Overlap
          </Toggle>
          <Toggle size="sm" variant="outline" pressed={isRTL} onPressedChange={setIsRTL}>
            RTL
          </Toggle>
          <Toggle size="sm" variant="outline" pressed={showGuides} onPressedChange={setShowGuides}>
            Guides
          </Toggle>
          <Toggle size="sm" variant="outline" pressed={allHandles} onPressedChange={setAllHandles}>
            8 Handles
          </Toggle>
        </Box>
      </Box>

      {/* Canvas Preview */}
      <div ref={containerRef} className="w-full">
        <Box
          className="docs-sim-frame"
          style={{ width: simWidth === "auto" ? "100%" : simWidth }}
        >
          <Box className="docs-sim-chrome">
            <span className="docs-dot-row" aria-hidden="true">
              <span className="docs-win-dot bg-[#ff5f57]" />
              <span className="docs-win-dot bg-[#febc2e]" />
              <span className="docs-win-dot bg-[#28c840]" />
            </span>
            <Badge size="sm" variant="secondary" pill className="tabular-nums">
              {grid.breakpoint.toUpperCase()} · {grid.cols} cols · {Math.round(effectiveWidth)}px
            </Badge>
            <span className="w-6" />
          </Box>

          <Box className="docs-demo-stage-dots p-2.5">
            <ResponsiveReactGridLayout
              width={effectiveWidth}
              layouts={grid.layouts}
              breakpoints={BREAKPOINTS}
              cols={colsMap}
              rowHeight={rowHeight}
              margin={[marginPx, marginPx]}
              containerPadding={[paddingPx, paddingPx]}
              compactType={compactMode}
              isDraggable={isDraggable}
              isResizable={isResizable}
              isBounded={isBounded}
              isLocked={grid.isLocked}
              isRTL={isRTL}
              preventCollision={preventCollision}
              allowOverlap={allowOverlap}
              resizeHandles={allHandles ? ALL_HANDLES : ["se"]}
              resizeHandleVariant={handleVariant}
              showGridLines={showGuides ? "always" : "never"}
              onBreakpointChange={(bp, c) => {
                grid.onBreakpointChange(bp);
                pushLog(`Breakpoint → ${bp} (${c} cols)`);
              }}
              onLayoutChange={grid.onLayoutChange}
              onDragStop={(_l, _o, n) => n && pushLog(`Moved ${n.i} → (${n.x}, ${n.y})`)}
              onResizeStop={(_l, _o, n) => n && pushLog(`Resized ${n.i} → ${n.w}×${n.h}`)}
            >
              {grid.currentLayout.map((item) => {
                const isNarrowCard = simWidth === 380 && item.w <= 3;
                return (
                  <div key={item.i}>
                    <GridItemCard
                      title={item.i.toUpperCase()}
                      subtitle={
                        isNarrowCard
                          ? `${item.w}×${item.h}`
                          : `${item.w}×${item.h} · (${item.x},${item.y})`
                      }
                      badge={item.static ? "Pinned" : undefined}
                      badgeVariant="warning"
                      isLocked={grid.isLocked || Boolean(item.static)}
                      onToggleLock={() => {
                        grid.toggleStatic(item.i);
                        pushLog(`${item.static ? "Unlocked" : "Pinned"} ${item.i}`);
                      }}
                      onRemove={() => {
                        grid.removeItem(item.i);
                        pushLog(`Removed ${item.i}`);
                      }}
                    >
                      <Text
                        style={{
                          margin: 0,
                          fontSize: "0.78rem",
                          color: "var(--docs-text-secondary)",
                        }}
                      >
                        {isNarrowCard
                          ? `At (${item.x},${item.y})`
                          : "Drag, resize, or use Arrow keys."}
                      </Text>
                    </GridItemCard>
                  </div>
                );
              })}
            </ResponsiveReactGridLayout>
          </Box>
        </Box>
      </div>

      {/* Event Log */}
      <Box className="docs-panel mt-6 p-4">
        <Text
          style={{
            margin: "0 0 8px",
            fontSize: "0.72rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "var(--docs-text-muted)",
          }}
        >
          Event Log
        </Text>
        <Box className="flex flex-col gap-1 font-mono text-xs">
          {logs.map((entry, idx) => (
            <div
              key={`${idx}-${entry}`}
              style={{
                color: idx === 0 ? "var(--docs-accent)" : "var(--docs-text-muted)",
              }}
            >
              {entry}
            </div>
          ))}
        </Box>
      </Box>

      {/* JSON Export / Import Modal */}
      <Modal open={jsonModalOpen} onClose={() => setJsonModalOpen(false)} size="lg">
        <ModalHeader>
          <ModalTitle>Export / Import Layout JSON</ModalTitle>
        </ModalHeader>
        <ModalBody>
          <Box className="flex flex-col gap-3">
            <JsonViewer data={grid.layouts} />
            <label htmlFor="kfl-import-json" className="text-xs font-semibold">
              Paste JSON to import &amp; validate:
            </label>
            <textarea
              id="kfl-import-json"
              rows={6}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              className="w-full rounded-lg border border-border bg-muted/40 p-2.5 font-mono text-xs text-foreground"
            />
            {importError ? (
              <Alert variant="danger">
                <AlertBody>{importError}</AlertBody>
              </Alert>
            ) : null}
          </Box>
        </ModalBody>
        <ModalFooter>
          <Button variant="ghost" size="sm" onClick={() => setJsonModalOpen(false)}>
            Close
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              const res = grid.importJSON(importText);
              if (!res.ok) {
                setImportError(res.error);
              } else {
                setImportError(null);
                setJsonModalOpen(false);
                pushLog("Imported layout JSON");
              }
            }}
          >
            <ButtonIcon><Upload size={13} /></ButtonIcon>
            <ButtonText>Apply JSON</ButtonText>
          </Button>
        </ModalFooter>
      </Modal>
    </Div>
  );
};
