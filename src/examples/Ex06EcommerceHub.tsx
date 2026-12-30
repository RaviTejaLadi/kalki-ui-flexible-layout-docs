import * as React from "react";
import { PackageCheck, RotateCcw, ShoppingBag, ShoppingCart, Tag as TagIcon } from "lucide-react";
import {
  GridItemCard,
  GridToolbar,
  ResponsiveGridLayout,
  useGridLayout,
} from "kalki-ui-flexible-layout";
import { Box } from "kalki-ui/box";
import { Badge } from "kalki-ui/badge";
import { Text } from "kalki-ui/text";
import { Banner, BannerSubTitle, BannerTitle } from "kalki-ui/banner";
import { Alert, AlertBody, AlertHeader } from "kalki-ui/alert";
import { Table, TableBody, TableCell, TableHead, TableRow } from "kalki-ui/table";
import { DonutChart } from "../components/Charts";

const INITIAL_LAYOUTS = {
  lg: [
    { i: "promo", x: 0, y: 0, w: 12, h: 2, static: true },
    { i: "gross", x: 0, y: 2, w: 3, h: 2 },
    { i: "orders-kpi", x: 3, y: 2, w: 3, h: 2 },
    { i: "aov", x: 6, y: 2, w: 3, h: 2 },
    { i: "refunds", x: 9, y: 2, w: 3, h: 2 },
    { i: "orders", x: 0, y: 4, w: 8, h: 4, minW: 4, minH: 3 },
    { i: "channels", x: 8, y: 4, w: 4, h: 4, minW: 3, minH: 3 },
    { i: "inventory", x: 0, y: 8, w: 12, h: 2 },
  ],
  md: [
    { i: "promo", x: 0, y: 0, w: 10, h: 2, static: true },
    { i: "gross", x: 0, y: 2, w: 5, h: 2 },
    { i: "orders-kpi", x: 5, y: 2, w: 5, h: 2 },
    { i: "aov", x: 0, y: 4, w: 5, h: 2 },
    { i: "refunds", x: 5, y: 4, w: 5, h: 2 },
    { i: "orders", x: 0, y: 6, w: 10, h: 4 },
    { i: "channels", x: 0, y: 10, w: 6, h: 4 },
    { i: "inventory", x: 6, y: 10, w: 4, h: 4 },
  ],
  sm: [
    { i: "promo", x: 0, y: 0, w: 6, h: 2, static: true },
    { i: "gross", x: 0, y: 2, w: 3, h: 2 },
    { i: "orders-kpi", x: 3, y: 2, w: 3, h: 2 },
    { i: "aov", x: 0, y: 4, w: 3, h: 2 },
    { i: "refunds", x: 3, y: 4, w: 3, h: 2 },
    { i: "orders", x: 0, y: 6, w: 6, h: 4 },
    { i: "channels", x: 0, y: 10, w: 6, h: 4 },
    { i: "inventory", x: 0, y: 14, w: 6, h: 2 },
  ],
};

const BREAKPOINTS = { lg: 1024, md: 768, sm: 0 };
const COLS = { lg: 12, md: 10, sm: 6 };

export const Ex06EcommerceHub: React.FC = () => {
  const grid = useGridLayout({
    initialLayouts: INITIAL_LAYOUTS,
    breakpoints: BREAKPOINTS,
    cols: COLS,
    defaultBreakpoint: "lg",
  });

  const kpis = [
    { id: "gross", title: "Gross Sales", value: "$84,920", badge: "+18.4%", variant: "success" as const, icon: <ShoppingBag size={14} /> },
    { id: "orders-kpi", title: "Orders Shipped", value: "1,284", badge: "96% on-time", variant: "primary" as const, icon: <PackageCheck size={14} /> },
    { id: "aov", title: "Avg Order Value", value: "$66.14", badge: "+4.2%", variant: "info" as const, icon: <ShoppingCart size={14} /> },
    { id: "refunds", title: "Return Rate", value: "1.8%", badge: "-0.4%", variant: "warning" as const, icon: <RotateCcw size={14} /> },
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
        rowHeight={58}
        margin={[12, 12]}
        containerPadding={[0, 0]}
        isLocked={grid.isLocked}
        draggableHandle=".kfl-drag-handle"
        onBreakpointChange={grid.onBreakpointChange}
        onLayoutChange={grid.onLayoutChange}
        aria-label="E-Commerce Operations Hub"
      >
        <div key="promo">
          <Banner
            background="linear-gradient(120deg, #0071e3 0%, #5856d6 100%)"
            style={{ height: "100%", borderRadius: 14, color: "#fff" }}
          >
            <BannerTitle style={{ color: "#fff" }}>Holiday Flash Sale · Live</BannerTitle>
            <BannerSubTitle style={{ color: "rgba(255,255,255,0.88)" }}>
              Pinned campaign bar (`static: true`) · Conversion tracking 5.4% above baseline
            </BannerSubTitle>
          </Banner>
        </div>

        {kpis.map((k) => (
          <div key={k.id}>
            <GridItemCard title={k.title} icon={k.icon} isLocked={grid.isLocked}>
              <Box style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 8 }}>
                <span className="docs-kpi-value">{k.value}</span>
                <Badge size="sm" variant={k.variant} pill>{k.badge}</Badge>
              </Box>
            </GridItemCard>
          </div>
        ))}

        <div key="orders">
          <GridItemCard title="Recent Fulfillment Queue" flush isLocked={grid.isLocked}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell isHeader>Order</TableCell>
                  <TableCell isHeader>Customer</TableCell>
                  <TableCell isHeader>Items</TableCell>
                  <TableCell isHeader>Total</TableCell>
                  <TableCell isHeader>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {[
                  { id: "#ORD-8821", customer: "Elena Rostova", items: 3, total: "$184.00", state: "Shipped", v: "success" as const },
                  { id: "#ORD-8822", customer: "Devon Brooks", items: 1, total: "$62.50", state: "Packing", v: "info" as const },
                  { id: "#ORD-8823", customer: "Nadia Chen", items: 2, total: "$129.90", state: "Processing", v: "primary" as const },
                  { id: "#ORD-8824", customer: "Tomas Herrera", items: 4, total: "$248.00", state: "Delivered", v: "success" as const },
                ].map((o) => (
                  <TableRow key={o.id}>
                    <TableCell className="tabular-nums"><strong>{o.id}</strong></TableCell>
                    <TableCell>{o.customer}</TableCell>
                    <TableCell className="tabular-nums">{o.items}</TableCell>
                    <TableCell className="tabular-nums">{o.total}</TableCell>
                    <TableCell><Badge size="sm" variant={o.v} pill>{o.state}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </GridItemCard>
        </div>

        <div key="channels">
          <GridItemCard title="Sales by Channel" icon={<TagIcon size={14} />} isLocked={grid.isLocked}>
            <Box style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, flexWrap: "wrap", height: "100%" }}>
              <DonutChart
                title="Revenue share by sales channel"
                centerLabel="$84.9K"
                centerSub="Total"
                segments={[
                  { label: "Direct Web", value: 48, color: "var(--docs-accent)" },
                  { label: "Mobile App", value: 28, color: "var(--docs-purple)" },
                  { label: "Marketplace", value: 16, color: "var(--docs-success)" },
                  { label: "Retail", value: 8, color: "var(--docs-warning)" },
                ]}
              />
              <Box style={{ display: "flex", flexDirection: "column", gap: 5, fontSize: "0.78rem" }}>
                {[
                  { label: "Direct Web (48%)", c: "var(--docs-accent)" },
                  { label: "Mobile App (28%)", c: "var(--docs-purple)" },
                  { label: "Marketplace (16%)", c: "var(--docs-success)" },
                  { label: "Retail (8%)", c: "var(--docs-warning)" },
                ].map((s) => (
                  <Box key={s.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ width: 8, height: 8, borderRadius: 99, background: s.c }} />
                    <Text style={{ margin: 0 }}>{s.label}</Text>
                  </Box>
                ))}
              </Box>
            </Box>
          </GridItemCard>
        </div>

        <div key="inventory">
          <Alert variant="warning" style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <AlertHeader>Low Inventory Alert — 3 SKUs Below Reorder Point</AlertHeader>
            <AlertBody>Studio Headphones (12 left), Matte Desk Mat (8 left), and USB-C Hub Pro (5 left) require supplier restock.</AlertBody>
          </Alert>
        </div>
      </ResponsiveGridLayout>
    </Box>
  );
};
