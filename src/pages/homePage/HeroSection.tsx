import { useState } from "react";
import { ArrowRight, Check, Copy, Terminal } from "lucide-react";
import {
  Button,
  Code,
  Div,
  Heading,
  LinkButton,
  Paragraph,
  Stack,
  Text,
} from "kalki-ui";

const installCommand = "npm install kalki-ui-flexible-layout kalki-ui";

export function HeroSection() {
  const [copyStatus, setCopyStatus] = useState("");

  async function copyInstallCommand() {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Copy failed");
    }
    window.setTimeout(() => setCopyStatus(""), 2000);
  }

  return (
    <section className="docs-width py-14 text-center sm:py-20 lg:py-22">
      <Div className="mx-auto flex max-w-3xl flex-col items-center rounded-none bg-transparent transition-none">
        <Div className="docs-pill-badge mb-6 transition-none">
          <Div className="docs-status-dot rounded-full transition-none" />
          <Text size="xs" className="text-xs font-medium text-foreground">
            v1.0.0 — Drag, 8-way resize, RTL, undo/redo &amp; keyboard native
          </Text>
        </Div>

        <Heading as="h1" className="docs-display mx-auto">
          Build grids with{" "}
          <span className="docs-gradient-text">precision.</span>
        </Heading>

        <Paragraph
          size="lg"
          className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          A production-ready, responsive React layout engine built exclusively on
          Kalki UI. Undo/redo history, external drag-from-palette dropping, RTL
          mirroring, static pinning, and full keyboard accessibility — with{" "}
          <Code variant="light" size="sm">kalki-ui/slider</Code> and macOS-calibrated chrome.
        </Paragraph>

        <Stack
          direction="row"
          flexWrap="wrap"
          justifyContent="center"
          spacing={12}
          className="mt-8"
        >
          <LinkButton
            to="/installation"
            variant="primary"
            className="docs-action docs-action-primary h-auto"
          >
            Get started <ArrowRight size={15} aria-hidden="true" />
          </LinkButton>
          <LinkButton
            to="/examples"
            variant="outline"
            className="docs-action docs-action-secondary h-auto"
          >
            Explore 15 examples
          </LinkButton>
          <LinkButton
            to="/playground"
            variant="outline"
            className="docs-action docs-action-secondary h-auto"
          >
            Open playground
          </LinkButton>
        </Stack>

        <Div className="mt-8 flex max-w-full items-center gap-2 rounded-xl border border-border/90 bg-card/90 py-1 pl-3.5 pr-1.5 shadow-[var(--docs-shadow-card)] backdrop-blur-md transition-none">
          <Terminal size={15} className="shrink-0 text-muted-foreground" aria-hidden="true" />
          <Code
            variant="light"
            size="sm"
            className="min-w-0 select-all whitespace-normal break-words border-0 bg-transparent p-0 text-xs text-foreground sm:text-[13px]"
          >
            {installCommand}
          </Code>
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={copyInstallCommand}
            aria-label="Copy install command"
            className="h-8 w-8 shrink-0 rounded-lg p-0 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            {copyStatus === "Copied" ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
          </Button>
        </Div>
        <Div role="status" className="mt-1.5 min-h-[1rem] rounded-none bg-transparent transition-none">
          <Paragraph size="xs" className="text-xs text-muted-foreground">
            {copyStatus}
          </Paragraph>
        </Div>
      </Div>
    </section>
  );
}
