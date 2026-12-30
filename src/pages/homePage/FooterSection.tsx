import { Div, Link, Paragraph } from "kalki-ui";
import Logo from "@/components/shared/TopBar/Logo";

export const FooterSection = () => {
  return (
    <footer className="border-t border-border/80 bg-card/50 backdrop-blur-md">
      <Div className="docs-width flex flex-col gap-6 rounded-none bg-transparent py-10 transition-none sm:flex-row sm:items-center sm:justify-between sm:pr-16">
        <Link to="/" className="inline-flex items-center text-foreground" aria-label="Kalki UI Flexible Layout">
          <Logo />
        </Link>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] font-medium text-muted-foreground"
        >
          <Link to="/installation" className="text-muted-foreground transition-colors hover:text-foreground">
            Installation
          </Link>
          <Link to="/examples" className="text-muted-foreground transition-colors hover:text-foreground">
            Examples
          </Link>
          <Link to="/playground" className="text-muted-foreground transition-colors hover:text-foreground">
            Playground
          </Link>
          <Link to="/api-reference" className="text-muted-foreground transition-colors hover:text-foreground">
            API Reference
          </Link>
          <Link
            to="https://github.com/RaviTejaLadi/kalki-ui-flexible-layout"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            GitHub
          </Link>
        </nav>

        <Paragraph size="xs" className="text-xs leading-normal text-muted-foreground">
          Built by{" "}
          <Link
            target="_blank"
            rel="noopener noreferrer"
            to="https://ravitejaladi.vercel.app/"
            className="font-semibold text-foreground transition-colors hover:text-primary"
            aria-label="Ravi Teja Ladi"
          >
            Ravi Teja Ladi
          </Link>
        </Paragraph>
      </Div>
    </footer>
  );
};
