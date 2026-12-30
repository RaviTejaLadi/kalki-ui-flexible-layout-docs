import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { Search } from "lucide-react";
import { Badge, Box, Div, Heading, Paragraph } from "kalki-ui";
import Head from "@/components/Head";
import { UseCaseSection } from "@/components/shared/UseCaseSection";
import { EXAMPLES } from "@/examples/registry";

export default function ExamplesPage() {
  const { hash } = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(EXAMPLES.map((e) => e.category)))],
    []
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXAMPLES.filter((ex) => {
      const catOk = selectedCategory === "All" || ex.category === selectedCategory;
      const qOk =
        !q ||
        ex.title.toLowerCase().includes(q) ||
        ex.category.toLowerCase().includes(q) ||
        ex.features.some((f) => f.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [selectedCategory, query]);

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [hash]);

  return (
    <Div className="docs-page-enter docs-width py-10 sm:py-14 rounded-none bg-transparent transition-none">
      <Head
        title="Examples"
        description="15 real-world interactive production examples built with kalki-ui-flexible-layout and Kalki UI."
      />

      <Box className="docs-page-intro">
        <Box className="flex flex-wrap items-end justify-between gap-4">
          <Box className="max-w-2xl">
            <Badge variant="primary" pill className="mb-3">
              15 Production Showcases
            </Badge>
            <Heading as="h1" className="docs-page-title">
              Real-World Examples
            </Heading>
            <Paragraph className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Every example below is live, responsive, keyboard-accessible, and built exclusively on Kalki UI components. Switch any window to <strong>Code</strong> to copy the TSX source.
            </Paragraph>
          </Box>

          <Box style={{ position: "relative", minWidth: 240 }}>
            <Search
              size={14}
              aria-hidden="true"
              style={{
                position: "absolute",
                left: 10,
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--docs-text-muted)",
                pointerEvents: "none",
              }}
            />
            <input
              type="search"
              aria-label="Filter examples"
              placeholder="Search examples..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="docs-search-input"
            />
          </Box>
        </Box>

        <Div className="docs-jump-grid mt-6 bg-transparent">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-current={selectedCategory === cat ? "location" : undefined}
              className="docs-jump-pill"
            >
              {cat}
            </button>
          ))}
        </Div>
      </Box>

      {/* Jump Links */}
      <nav aria-label="Example jump links" className="docs-jump-grid mb-10">
        {visible.map((ex, i) => (
          <a key={ex.id} href={`#${ex.id}`} className="docs-jump-pill" style={{ textDecoration: "none" }}>
            <span className="font-mono text-[11px] opacity-70">{String(i + 1).padStart(2, "0")}</span>
            <span>{ex.shortTitle}</span>
          </a>
        ))}
      </nav>

      {visible.map((ex) => {
        const Component = ex.component;
        return (
          <UseCaseSection
            key={ex.id}
            id={ex.id}
            title={ex.title}
            badge={ex.category}
            description={ex.description}
            code={ex.code}
            codeTitle={`${ex.id}.tsx`}
            tip={`Features: ${ex.features.join(" · ")}. Focus any card and press Arrow / Shift+Arrow keys to move or resize.`}
          >
            <Component />
          </UseCaseSection>
        );
      })}
    </Div>
  );
}
