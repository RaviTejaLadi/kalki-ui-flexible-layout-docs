import * as React from "react";
import { useState } from "react";
import { CandlestickChart as CandleIcon, Layers, Newspaper, Wallet } from "lucide-react";
import {
  GridItemCard,
  GridToolbar,
  ResponsiveGridLayout,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import { Box } from "kalki-ui/box";
import { Badge } from "kalki-ui/badge";
import { Button } from "kalki-ui/button";
import { Text } from "kalki-ui/text";
import { ToggleGroup, ToggleGroupItem } from "kalki-ui/toggle";
import { Table, TableBody, TableCell, TableHead, TableRow } from "kalki-ui/table";
import { CandlestickChart, Sparkline } from "../components/Charts";

const INITIAL_LAYOUTS = {
  lg: [
    { i: "chart", x: 0, y: 0, w: 7, h: 5, minW: 4, minH: 3 },
    { i: "orderbook", x: 7, y: 0, w: 3, h: 5, minW: 2, minH: 3 },
    { i: "ticket", x: 10, y: 0, w: 2, h: 5, minW: 2, minH: 4 },
    { i: "watchlist", x: 0, y: 5, w: 7, h: 4, minW: 4, minH: 3 },
    { i: "news", x: 7, y: 5, w: 5, h: 4, minW: 3, minH: 3 },
  ],
  md: [
    { i: "chart", x: 0, y: 0, w: 10, h: 5 },
    { i: "orderbook", x: 0, y: 5, w: 5, h: 4 },
    { i: "ticket", x: 5, y: 5, w: 5, h: 4 },
    { i: "watchlist", x: 0, y: 9, w: 10, h: 4 },
    { i: "news", x: 0, y: 13, w: 10, h: 4 },
  ],
  sm: [
    { i: "chart", x: 0, y: 0, w: 6, h: 5 },
    { i: "ticket", x: 0, y: 5, w: 6, h: 4 },
    { i: "orderbook", x: 0, y: 9, w: 6, h: 4 },
    { i: "watchlist", x: 0, y: 13, w: 6, h: 4 },
    { i: "news", x: 0, y: 17, w: 6, h: 4 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 10, sm: 6 };

const TICKERS = [
  { symbol: "NVDA", name: "NVIDIA Corp", price: 142.85, change: "+3.42%", up: true, spark: [131, 134, 133, 137, 139, 141, 142.85] },
  { symbol: "AAPL", name: "Apple Inc.", price: 231.12, change: "+1.18%", up: true, spark: [224, 226, 225, 228, 229, 230, 231.12] },
  { symbol: "MSFT", name: "Microsoft", price: 448.6, change: "-0.45%", up: false, spark: [452, 453, 451, 450, 449, 450, 448.6] },
  { symbol: "TSLA", name: "Tesla Inc.", price: 318.2, change: "+5.04%", up: true, spark: [294, 301, 299, 306, 312, 315, 318.2] },
];

const CANDLES = [
  { o: 132, h: 136, l: 130, c: 135 },
  { o: 135, h: 137, l: 133, c: 134 },
  { o: 134, h: 139, l: 133, c: 138 },
  { o: 138, h: 140, l: 136, c: 137 },
  { o: 137, h: 141, l: 136, c: 140 },
  { o: 140, h: 143, l: 139, c: 142 },
  { o: 142, h: 144, l: 140, c: 141 },
  { o: 141, h: 145, l: 140, c: 143 },
  { o: 143, h: 146, l: 142, c: 144 },
  { o: 144, h: 145, l: 141, c: 142 },
  { o: 142, h: 147, l: 141, c: 146 },
  { o: 146, h: 148, l: 142, c: 143 },
];

const ASKS = [
  { price: "143.10", size: 820, depth: 82 },
  { price: "143.02", size: 540, depth: 54 },
  { price: "142.95", size: 390, depth: 39 },
  { price: "142.89", size: 210, depth: 21 },
];

const BIDS = [
  { price: "142.85", size: 480, depth: 48 },
  { price: "142.78", size: 710, depth: 71 },
  { price: "142.71", size: 320, depth: 32 },
  { price: "142.65", size: 950, depth: 95 },
];

export const Ex02TradingTerminal: React.FC = () => {
  const [selected, setSelected] = useState(TICKERS[0]);
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [qty, setQty] = useState(25);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);

  const grid = useGridLayout({
    initialLayouts: INITIAL_LAYOUTS,
    breakpoints: BREAKPOINTS,
    cols: COLS,
    defaultBreakpoint: "lg",
  });

  const orderTotal = (qty * selected.price).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <Box style={{ display: "flex", flexDirection: "column", gap: 12 }}>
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
        breakpoints={BREAKPOINTS}
        cols={COLS}
        rowHeight={56}
        margin={[8, 8]}
        containerPadding={[0, 0]}
        isLocked={grid.isLocked}
        draggableHandle=".kfl-drag-handle"
        onBreakpointChange={grid.onBreakpointChange}
        onLayoutChange={grid.onLayoutChange}
        aria-label="Financial Trading Terminal"
      >
        <div key="chart">
          <GridItemCard
            title={`${selected.symbol} · ${selected.name}`}
            subtitle="15m Intraday OHLC"
            badge={`${selected.price.toFixed(2)} (${selected.change})`}
            badgeVariant={selected.up ? "success" : "danger"}
            icon={<CandleIcon size={14} />}
            isLocked={grid.isLocked}
          >
            <CandlestickChart candles={CANDLES} title={`${selected.symbol} candlestick price chart`} />
          </GridItemCard>
        </div>

        <div key="orderbook">
          <GridItemCard title="Order Book" subtitle="L2 Depth" icon={<Layers size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: "0.78rem" }} className="tabular-nums">
              {ASKS.map((a) => (
                <Box key={a.price} style={{ position: "relative", display: "flex", justifyContent: "space-between", padding: "3px 6px", borderRadius: 4, overflow: "hidden" }}>
                  <span aria-hidden="true" style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: `${a.depth}%`, background: "rgba(220,38,38,0.14)" }} />
                  <span style={{ position: "relative", color: "var(--docs-danger)", fontWeight: 600 }}>{a.price}</span>
                  <span style={{ position: "relative" }}>{a.size}</span>
                </Box>
              ))}
              <Box style={{ textAlign: "center", padding: "4px 0", fontWeight: 700, borderTop: "1px solid var(--docs-border)", borderBottom: "1px solid var(--docs-border)" }}>
                Spread 0.04
              </Box>
              {BIDS.map((b) => (
                <Box key={b.price} style={{ position: "relative", display: "flex", justifyContent: "space-between", padding: "3px 6px", borderRadius: 4, overflow: "hidden" }}>
                  <span aria-hidden="true" style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: `${b.depth}%`, background: "rgba(22,163,74,0.14)" }} />
                  <span style={{ position: "relative", color: "var(--docs-success)", fontWeight: 600 }}>{b.price}</span>
                  <span style={{ position: "relative" }}>{b.size}</span>
                </Box>
              ))}
            </Box>
          </GridItemCard>
        </div>

        <div key="ticket">
          <GridItemCard title="Trade" icon={<Wallet size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <ToggleGroup
                type="single"
                size="sm"
                value={[side]}
                onValueChange={(v) => v[0] && setSide(v[0] as "buy" | "sell")}
                aria-label="Order side"
              >
                <ToggleGroupItem value="buy">Buy</ToggleGroupItem>
                <ToggleGroupItem value="sell">Sell</ToggleGroupItem>
              </ToggleGroup>

              <Box>
                <label htmlFor="kfl-trade-qty" style={{ fontSize: "0.72rem", color: "var(--docs-text-muted)", display: "block", marginBottom: 4 }}>
                  Shares ({selected.symbol})
                </label>
                <input
                  id="kfl-trade-qty"
                  type="number"
                  min={1}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                  className="docs-search-input"
                  style={{ paddingLeft: 10 }}
                />
              </Box>

              <Box style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem" }}>
                <span className="docs-muted">Est. Total</span>
                <strong className="tabular-nums">${orderTotal}</strong>
              </Box>

              <Button
                block
                size="sm"
                variant={side === "buy" ? "success" : "danger"}
                onClick={() =>
                  setSubmittedMsg(`${side.toUpperCase()} ${qty} ${selected.symbol} @ $${selected.price.toFixed(2)}`)
                }
              >
                {side === "buy" ? "Place Buy Order" : "Place Sell Order"}
              </Button>

              {submittedMsg ? (
                <Text style={{ margin: 0, fontSize: "0.72rem", color: "var(--docs-success)" }}>
                  Simulated: {submittedMsg}
                </Text>
              ) : null}
            </Box>
          </GridItemCard>
        </div>

        <div key="watchlist">
          <GridItemCard title="Watchlist" subtitle="Click a symbol to load" flush isLocked={grid.isLocked}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell isHeader>Ticker</TableCell>
                  <TableCell isHeader>Last</TableCell>
                  <TableCell isHeader>Change</TableCell>
                  <TableCell isHeader>Trend</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {TICKERS.map((t) => (
                  <TableRow
                    key={t.symbol}
                    onClick={() => {
                      setSelected(t);
                      setSubmittedMsg(null);
                    }}
                    style={{
                      cursor: "pointer",
                      background: selected.symbol === t.symbol ? "var(--docs-accent-soft)" : undefined,
                    }}
                  >
                    <TableCell>
                      <strong>{t.symbol}</strong>{" "}
                      <span style={{ color: "var(--docs-text-muted)", fontSize: "0.75rem" }}>{t.name}</span>
                    </TableCell>
                    <TableCell className="tabular-nums">${t.price.toFixed(2)}</TableCell>
                    <TableCell>
                      <Badge size="sm" variant={t.up ? "success" : "danger"} pill>
                        {t.change}
                      </Badge>
                    </TableCell>
                    <TableCell style={{ width: 92 }}>
                      <Sparkline
                        data={t.spark}
                        color={t.up ? "var(--docs-success)" : "var(--docs-danger)"}
                        height={22}
                        title={`${t.symbol} intraday trend`}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GridItemCard>
        </div>

        <div key="news">
          <GridItemCard title="Market Wire" icon={<Newspaper size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { tag: "Semi", headline: "Data center capex outlook lifted across hyperscalers", time: "4m" },
                { tag: "Macro", headline: "Treasury yields ease ahead of afternoon auction", time: "18m" },
                { tag: "Cloud", headline: "Enterprise AI inference demand accelerates in Q4", time: "41m" },
              ].map((n) => (
                <Box key={n.headline} style={{ paddingBottom: 8, borderBottom: "1px solid var(--docs-border)" }}>
                  <Box style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                    <Badge size="sm" variant="info" pill>{n.tag}</Badge>
                    <Text style={{ margin: 0, fontSize: "0.72rem", color: "var(--docs-text-muted)" }}>{n.time} ago</Text>
                  </Box>
                  <Text style={{ margin: 0, fontSize: "0.82rem", fontWeight: 500 }}>{n.headline}</Text>
                </Box>
              ))}
            </Box>
          </GridItemCard>
        </div>
      </ResponsiveGridLayout>
    </Box>
  );
};
