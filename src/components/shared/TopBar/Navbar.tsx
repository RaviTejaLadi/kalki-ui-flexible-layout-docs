import { useEffect, useState } from "react";
import { Code2, Menu } from "lucide-react";
import { useLocation } from "react-router-dom";
import {
  Badge,
  Button,
  Div,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerTitle,
  Link,
  Stack,
} from "kalki-ui";
import Logo from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const links = [
  { title: "Installation", url: "/installation" },
  { title: "Examples", url: "/examples" },
  { title: "Playground", url: "/playground" },
  { title: "API Reference", url: "/api-reference" },
  { title: "Accessibility", url: "/accessibility" },
];

export function Navbar() {
  const { pathname } = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        data-scrolled={scrolled ? "true" : undefined}
        className="docs-header fixed inset-x-0 top-0 z-50 border-b border-border/80"
      >
        <Div className="docs-width flex h-14 items-center gap-4 rounded-none bg-transparent transition-none sm:gap-6">
          <Link to="/" aria-label="Kalki UI Flexible Layout">
            <Logo />
          </Link>

          <Badge
            variant="light"
            size="sm"
            pill
            className="docs-version-badge border-border/80 bg-card/70 font-mono text-[10px] text-muted-foreground"
          >
            v1.0.0
          </Badge>

          <nav aria-label="Documentation" className="docs-navbar-links">
            {links.map(({ title, url }) => (
              <Link
                key={url}
                to={url}
                aria-current={pathname === url ? "page" : undefined}
                className="docs-nav-link"
              >
                {title}
              </Link>
            ))}
          </nav>

          <Stack direction="row" alignItems="center" spacing={6} className="ml-auto">
            <ThemeToggle />
            <Link
              to="https://github.com/RaviTejaLadi/kalki-ui-flexible-layout"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View source on GitHub"
              className="docs-icon text-foreground"
            >
              <Code2 size={16} aria-hidden="true" />
            </Link>
            <Div className="docs-mobile-menu-btn rounded-none bg-transparent transition-none">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="docs-icon h-9 w-9 p-0 hover:scale-100"
                aria-label="Open navigation"
                aria-expanded={mobileNavOpen}
                onClick={() => setMobileNavOpen(true)}
              >
                <Menu size={18} aria-hidden="true" />
              </Button>
            </Div>
          </Stack>
        </Div>
      </header>

      <Drawer
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        position="right"
        width="300px"
        aria-label="Documentation navigation"
      >
        <DrawerHeader closeButton onClose={() => setMobileNavOpen(false)}>
          <DrawerTitle>Documentation</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <nav aria-label="Mobile documentation" className="grid gap-1.5">
            {links.map(({ title, url }) => (
              <Link
                key={url}
                to={url}
                aria-current={pathname === url ? "page" : undefined}
                className="docs-nav-link py-2.5"
                onClick={() => setMobileNavOpen(false)}
              >
                {title}
              </Link>
            ))}
            <Link
              to="https://github.com/RaviTejaLadi/kalki-ui-flexible-layout"
              target="_blank"
              rel="noopener noreferrer"
              className="docs-nav-link py-2.5"
              onClick={() => setMobileNavOpen(false)}
            >
              <Code2 size={15} aria-hidden="true" />
              GitHub
            </Link>
          </nav>
        </DrawerBody>
      </Drawer>
    </>
  );
}
