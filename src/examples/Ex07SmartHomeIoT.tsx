import * as React from "react";
import { useState } from "react";
import { Camera, Lightbulb, Lock, Minus, Plus, ShieldCheck, Thermometer, Zap } from "lucide-react";
import {
  GridItemCard,
  GridToolbar,
  ResponsiveGridLayout,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import { Box } from "kalki-ui/box";
import { Badge } from "kalki-ui/badge";
import { Button } from "kalki-ui/button";
import { Toggle } from "kalki-ui/toggle";
import { Text } from "kalki-ui/text";
import { BarChart } from "../components/Charts";

const INITIAL_LAYOUTS = {
  lg: [
    { i: "thermostat", x: 0, y: 0, w: 4, h: 4, minW: 3, minH: 3 },
    { i: "lights", x: 4, y: 0, w: 4, h: 4, minW: 3, minH: 3 },
    { i: "security", x: 8, y: 0, w: 4, h: 4, minW: 3, minH: 3 },
    { i: "energy", x: 0, y: 4, w: 7, h: 4, minW: 4, minH: 3 },
    { i: "scenes", x: 7, y: 4, w: 5, h: 4, minW: 3, minH: 3 },
  ],
  md: [
    { i: "thermostat", x: 0, y: 0, w: 5, h: 4 },
    { i: "lights", x: 5, y: 0, w: 5, h: 4 },
    { i: "security", x: 0, y: 4, w: 5, h: 4 },
    { i: "scenes", x: 5, y: 4, w: 5, h: 4 },
    { i: "energy", x: 0, y: 8, w: 10, h: 4 },
  ],
  sm: [
    { i: "thermostat", x: 0, y: 0, w: 6, h: 4 },
    { i: "lights", x: 0, y: 4, w: 6, h: 4 },
    { i: "security", x: 0, y: 8, w: 6, h: 4 },
    { i: "energy", x: 0, y: 12, w: 6, h: 4 },
    { i: "scenes", x: 0, y: 16, w: 6, h: 4 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 10, sm: 6 };

export const Ex07SmartHomeIoT: React.FC = () => {
  const [temp, setTemp] = useState(21.5);
  const [lights, setLights] = useState<Record<string, boolean>>({
    "Living Room": true,
    Kitchen: true,
    Studio: false,
    Patio: false,
  });
  const [doorsLocked, setDoorsLocked] = useState(true);
  const [activeScene, setActiveScene] = useState("Evening Focus");

  const grid = useGridLayout({
    initialLayouts: INITIAL_LAYOUTS,
    breakpoints: BREAKPOINTS,
    cols: COLS,
    defaultBreakpoint: "lg",
  });

  const toggleRoom = (room: string) =>
    setLights((prev) => ({ ...prev, [room]: !prev[room] }));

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
        aria-label="Smart Home IoT Control Center"
      >
        <div key="thermostat">
          <GridItemCard title="Climate Control" icon={<Thermometer size={14} />} badge="Auto" badgeVariant="info" isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, height: "100%" }}>
              <span style={{ fontSize: "2.5rem", fontWeight: 700, letterSpacing: "-0.04em" }} className="tabular-nums">
                {temp.toFixed(1)}°C
              </span>
              <Text style={{ margin: 0, fontSize: "0.78rem", color: "var(--docs-text-muted)" }}>
                Humidity 44% · Indoor Air Good
              </Text>
              <Box style={{ display: "flex", gap: 10 }}>
                <Button size="sm" variant="outline" aria-label="Decrease temperature" onClick={() => setTemp((t) => Math.max(16, t - 0.5))}>
                  <Minus size={14} />
                </Button>
                <Button size="sm" variant="primary" aria-label="Increase temperature" onClick={() => setTemp((t) => Math.min(28, t + 0.5))}>
                  <Plus size={14} />
                </Button>
              </Box>
            </Box>
          </GridItemCard>
        </div>

        <div key="lights">
          <GridItemCard title="Lighting" icon={<Lightbulb size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {Object.entries(lights).map(([room, on]) => (
                <Toggle
                  key={room}
                  variant="outline"
                  pressed={on}
                  onPressedChange={() => toggleRoom(room)}
                  style={{ width: "100%", justifyContent: "space-between", padding: "10px 12px", height: "auto" }}
                >
                  <span>{room}</span>
                  <Badge size="sm" variant={on ? "warning" : "secondary"} pill>
                    {on ? "On" : "Off"}
                  </Badge>
                </Toggle>
              ))}
            </Box>
          </GridItemCard>
        </div>

        <div key="security">
          <GridItemCard title="Security & Locks" icon={<ShieldCheck size={14} />} badge={doorsLocked ? "Armed" : "Open"} badgeVariant={doorsLocked ? "success" : "danger"} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Box style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: 10, borderRadius: 10, background: "var(--docs-surface-subtle)" }}>
                <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Lock size={15} />
                  <Text style={{ margin: 0, fontWeight: 600, fontSize: "0.84rem" }}>Front &amp; Garage</Text>
                </Box>
                <Button size="xs" variant={doorsLocked ? "success" : "warning"} onClick={() => setDoorsLocked((v) => !v)}>
                  {doorsLocked ? "Locked" : "Unlocked"}
                </Button>
              </Box>
              <Box style={{ display: "flex", gap: 8 }}>
                {["Porch Cam", "Driveway"].map((cam) => (
                  <Box key={cam} style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid var(--docs-border)", display: "flex", flexDirection: "column", gap: 4 }}>
                    <Camera size={14} color="var(--docs-accent)" />
                    <Text style={{ margin: 0, fontSize: "0.78rem", fontWeight: 600 }}>{cam}</Text>
                    <Text style={{ margin: 0, fontSize: "0.7rem", color: "var(--docs-success)" }}>● Online</Text>
                  </Box>
                ))}
              </Box>
            </Box>
          </GridItemCard>
        </div>

        <div key="energy">
          <GridItemCard title="Solar & Grid Usage" subtitle="kWh today by hour" icon={<Zap size={14} />} isLocked={grid.isLocked}>
            <BarChart
              title="Hourly energy consumption in kWh"
              data={[
                { label: "06h", value: 1.2 },
                { label: "09h", value: 2.8 },
                { label: "12h", value: 1.6, color: "var(--docs-success)" },
                { label: "15h", value: 2.1, color: "var(--docs-success)" },
                { label: "18h", value: 3.9, color: "var(--docs-warning)" },
                { label: "21h", value: 3.1 },
              ]}
              unit=" kWh"
              height={155}
            />
          </GridItemCard>
        </div>

        <div key="scenes">
          <GridItemCard title="Quick Scenes" subtitle={`Active: ${activeScene}`} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {["Morning Bright", "Evening Focus", "Movie Night", "Away Eco"].map((scene) => (
                <Button
                  key={scene}
                  block
                  size="sm"
                  variant={activeScene === scene ? "primary" : "outline"}
                  onClick={() => {
                    setActiveScene(scene);
                    if (scene === "Away Eco") {
                      setTemp(18.5);
                      setDoorsLocked(true);
                    } else if (scene === "Morning Bright") {
                      setTemp(22.0);
                    }
                  }}
                >
                  {scene}
                </Button>
              ))}
            </Box>
          </GridItemCard>
        </div>
      </ResponsiveGridLayout>
    </Box>
  );
};
