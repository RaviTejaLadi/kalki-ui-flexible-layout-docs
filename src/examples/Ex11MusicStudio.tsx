import * as React from "react";
import { useState } from "react";
import { Disc3, Headphones, Pause, Play, Sliders, Volume2, VolumeX } from "lucide-react";
import {
  GridItemCard,
  GridToolbar,
  ResponsiveGridLayout,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import { Badge, Box, Button, ButtonIcon, ButtonText, Table, TableBody, TableCell, TableHead, TableRow, Text } from "kalki-ui";
import { Slider } from "kalki-ui/slider";
import { WaveformBars } from "../components/Charts";

const INITIAL_LAYOUTS = {
  lg: [
    { i: "transport", x: 0, y: 0, w: 12, h: 2, static: true },
    { i: "wave", x: 0, y: 2, w: 7, h: 3, minW: 4, minH: 2 },
    { i: "mixer", x: 7, y: 2, w: 5, h: 6, minW: 3, minH: 4 },
    { i: "stems", x: 0, y: 5, w: 7, h: 3, minW: 4, minH: 3 },
  ],
  md: [
    { i: "transport", x: 0, y: 0, w: 10, h: 2, static: true },
    { i: "wave", x: 0, y: 2, w: 10, h: 3 },
    { i: "mixer", x: 0, y: 5, w: 5, h: 5 },
    { i: "stems", x: 5, y: 5, w: 5, h: 5 },
  ],
  sm: [
    { i: "transport", x: 0, y: 0, w: 6, h: 2, static: true },
    { i: "wave", x: 0, y: 2, w: 6, h: 3 },
    { i: "mixer", x: 0, y: 5, w: 6, h: 5 },
    { i: "stems", x: 0, y: 10, w: 6, h: 4 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 10, sm: 6 };

const WAVE_DATA = [
  0.2, 0.35, 0.6, 0.85, 0.45, 0.72, 0.9, 0.55, 0.38, 0.62, 0.94, 0.82,
  0.48, 0.66, 0.4, 0.75, 0.88, 0.52, 0.3, 0.64, 0.78, 0.46, 0.82, 0.58,
  0.34, 0.68, 0.92, 0.62, 0.44, 0.76, 0.5, 0.28, 0.56, 0.72, 0.42, 0.3,
];

export const Ex11MusicStudio: React.FC = () => {
  const [playing, setPlaying] = useState(false);
  const [levels, setLevels] = useState<Record<string, number>>({
    Drums: 82,
    Bass: 74,
    Synth: 66,
    Vocals: 90,
  });
  const [muted, setMuted] = useState<Record<string, boolean>>({});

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
        aria-label="Audio & Music Studio Workspace"
      >
        <div key="transport">
          <Box
            style={{
              height: "100%",
              borderRadius: 14,
              border: "1px solid var(--docs-border)",
              background: "var(--docs-surface)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              padding: "10px 16px",
            }}
          >
            <Box style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Disc3 size={20} color="var(--docs-accent)" aria-hidden="true" />
              <Box>
                <Text style={{ margin: 0, fontWeight: 700, fontSize: "0.92rem" }}>
                  Midnight Horizon (Master Mix v4)
                </Text>
                <Text style={{ margin: 0, fontSize: "0.74rem", color: "var(--docs-text-muted)" }}>
                  118 BPM · F Minor · 48 kHz / 24-bit · Pinned Transport
                </Text>
              </Box>
            </Box>
            <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Badge variant="info" pill className="tabular-nums">01:42 / 03:58</Badge>
              <Button size="sm" variant={playing ? "warning" : "primary"} onClick={() => setPlaying((p) => !p)}>
                <ButtonIcon>{playing ? <Pause size={14} /> : <Play size={14} />}</ButtonIcon>
                <ButtonText>{playing ? "Pause" : "Play"}</ButtonText>
              </Button>
            </Box>
          </Box>
        </div>

        <div key="wave">
          <GridItemCard title="Master Waveform" subtitle="Stereo L/R Bus" icon={<Headphones size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 10, height: "100%" }}>
              <WaveformBars bars={WAVE_DATA} progress={playing ? 0.64 : 0.42} title="Master audio waveform" />
              <Box style={{ display: "flex", justifyContent: "space-between", fontSize: "0.74rem", color: "var(--docs-text-muted)" }} className="tabular-nums">
                <span>-11.2 LUFS Integrated</span>
                <span>True Peak -1.0 dBTP</span>
              </Box>
            </Box>
          </GridItemCard>
        </div>

        <div key="mixer">
          <GridItemCard title="Channel Mixer" subtitle="kalki-ui/slider faders" icon={<Sliders size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {Object.entries(levels).map(([ch, val]) => {
                const isMuted = Boolean(muted[ch]);
                return (
                  <Box key={ch} style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
                    <Box style={{ flex: 1, minWidth: 0 }}>
                      <Slider
                        label={ch}
                        min={0}
                        max={100}
                        value={val}
                        disabled={isMuted}
                        showValue
                        formatValue={(v) => (isMuted ? "Muted" : `${v}%`)}
                        variant={isMuted ? "danger" : "primary"}
                        size="sm"
                        onValueChange={(next) =>
                          setLevels((prev) => ({ ...prev, [ch]: next }))
                        }
                      />
                    </Box>
                    <Button
                      size="xs"
                      variant={isMuted ? "danger" : "ghost"}
                      aria-label={isMuted ? `Unmute ${ch}` : `Mute ${ch}`}
                      onClick={() => setMuted((prev) => ({ ...prev, [ch]: !prev[ch] }))}
                    >
                      {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
                    </Button>
                  </Box>
                );
              })}
            </Box>
          </GridItemCard>
        </div>

        <div key="stems">
          <GridItemCard title="Project Stems" flush isLocked={grid.isLocked}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell isHeader>Stem</TableCell>
                  <TableCell isHeader>Format</TableCell>
                  <TableCell isHeader>Size</TableCell>
                  <TableCell isHeader>State</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[
                  { name: "drums_bus.wav", fmt: "24-bit WAV", size: "48.2 MB", st: "Ready" },
                  { name: "analog_bass.wav", fmt: "24-bit WAV", size: "36.1 MB", st: "Ready" },
                  { name: "lead_vox_dry.wav", fmt: "24-bit WAV", size: "41.8 MB", st: "Comping" },
                ].map((s) => (
                  <TableRow key={s.name}>
                    <TableCell><strong>{s.name}</strong></TableCell>
                    <TableCell>{s.fmt}</TableCell>
                    <TableCell className="tabular-nums">{s.size}</TableCell>
                    <TableCell><Badge size="sm" variant={s.st === "Ready" ? "success" : "warning"} pill>{s.st}</Badge></TableCell>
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
