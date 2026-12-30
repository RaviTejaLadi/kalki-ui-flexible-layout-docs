import * as React from "react";
import { Badge, Box, Card, Div, Heading, Paragraph, Table, TableBody, TableCell, TableHead, TableRow, UnOrderedList, UnOrderedListItem } from "kalki-ui";
import Head from "@/components/Head";

export const AccessibilityPage: React.FC = () => (
  <Div className="docs-page-enter docs-width py-10 sm:py-14 rounded-none bg-transparent transition-none">
    <Head title="Accessibility" description="Keyboard controls, live announcements, touch targets, and performance guarantees." />

    <Box className="docs-page-intro max-w-4xl">
      <Badge variant="success" pill className="mb-3">Accessibility &amp; Perf</Badge>
      <Heading as="h1" className="docs-page-title">Built for Everyone &amp; 60 FPS</Heading>
      <Paragraph className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
        Keyboard navigation, screen reader announcements, touch targets, reduced motion, and CSS layout containment are first-class primitives.
      </Paragraph>
    </Box>

    <Box className="flex max-w-4xl flex-col gap-6">
      <Card className="docs-api-card overflow-hidden">
        <Div className="docs-api-table overflow-x-auto bg-transparent">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell isHeader>Shortcut</TableCell>
                <TableCell isHeader>Context</TableCell>
                <TableCell isHeader>Behavior</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell><span className="docs-kbd">Tab / Shift+Tab</span></TableCell>
                <TableCell>Grid canvas</TableCell>
                <TableCell>Focuses drag handle buttons or grid cards cleanly in DOM order.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><span className="docs-kbd">Arrow Keys</span></TableCell>
                <TableCell>Card or drag handle</TableCell>
                <TableCell>Moves focused item by <code>keyboardMoveStep</code> units; auto-mirrors in RTL mode.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><span className="docs-kbd">Shift + Arrow Keys</span></TableCell>
                <TableCell>Card or drag handle</TableCell>
                <TableCell>Resizes focused item by <code>keyboardResizeStep</code> units respecting min/max constraints.</TableCell>
              </TableRow>
              <TableRow>
                <TableCell><span className="docs-kbd">+ Button</span></TableCell>
                <TableCell>GridPalette items</TableCell>
                <TableCell>Single-pointer / keyboard fallback to add widgets without dragging.</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Div>
      </Card>

      <Card className="docs-api-card p-6">
        <Heading as="h2" className="mb-3 text-lg font-semibold text-foreground">
          Performance &amp; Resilience Guarantees
        </Heading>
        <UnOrderedList className="space-y-2 text-sm text-muted-foreground">
          <UnOrderedListItem><strong>CSS Layout Containment</strong>: <code>contain: style layout</code> on card bodies isolates internal chart or table updates from sibling grid items.</UnOrderedListItem>
          <UnOrderedListItem><strong>GPU Compositing</strong>: Items position via <code>translate3d(x, y, 0)</code> anchored cleanly at physical <code>top: 0; left: 0</code>.</UnOrderedListItem>
          <UnOrderedListItem><strong>Zero-Width Collapse Guard</strong>: Hidden tabs, modals, or accordions report 0px without corrupting column math.</UnOrderedListItem>
          <UnOrderedListItem><strong>Touch-Safe Scroll</strong>: <code>touch-action: none</code> applies exclusively to drag/resize handles so mobile scrolling stays smooth.</UnOrderedListItem>
          <UnOrderedListItem><strong>Coarse Pointer Sizing</strong>: Resize handles automatically expand to 32×32px on touch screens.</UnOrderedListItem>
          <UnOrderedListItem><strong>Reduced Motion</strong>: Transitions disable when <code>prefers-reduced-motion: reduce</code> is active.</UnOrderedListItem>
          <UnOrderedListItem><strong>Strict CSP Compatibility</strong>: Zero <code>eval()</code>, zero top-level <code>await</code>.</UnOrderedListItem>
          <UnOrderedListItem><strong>ARIA Live Region</strong>: Screen readers announce pickup, drop, resize, and external additions via <code>aria-live="polite"</code>.</UnOrderedListItem>
        </UnOrderedList>
      </Card>
    </Box>
  </Div>
);
export default AccessibilityPage;
