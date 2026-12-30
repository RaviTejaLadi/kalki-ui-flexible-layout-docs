import type { ReactNode } from "react";
import { Code2, Eye } from "lucide-react";
import { Badge, Div, Heading, Paragraph, Stack, Tab, Tabs } from "kalki-ui";
import { CodeBlock } from "../CodeBlock";
import { WindowFrame } from "./WindowFrame";

interface UseCaseSectionProps {
  id?: string;
  title: string;
  description?: string;
  badge?: string;
  code: string;
  codeTitle?: string;
  children: ReactNode;
  trailing?: ReactNode;
  tip?: string;
}

export const UseCaseSection = ({
  id,
  title,
  description,
  badge,
  code,
  codeTitle = "example.tsx",
  children,
  trailing,
  tip,
}: UseCaseSectionProps) => {
  return (
    <section id={id} className="mb-12 scroll-mt-24 sm:mb-16">
      <Div className="mb-4 rounded-none bg-transparent transition-none">
        <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={10}>
          <Heading
            as="h2"
            className="text-xl font-semibold tracking-[-0.025em] text-foreground sm:text-2xl"
          >
            {title}
          </Heading>
          {badge ? (
            <Badge variant="primary" size="sm" pill>
              {badge}
            </Badge>
          ) : null}
        </Stack>
        {description ? (
          <Paragraph
            size="sm"
            className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted-foreground"
          >
            {description}
          </Paragraph>
        ) : null}
      </Div>

      <Tabs
        size="sm"
        aria-label={`${title} view`}
        className="w-full"
        bodyStyles={{
          padding: 0,
          border: "none",
          background: "transparent",
          marginTop: "0.75rem",
        }}
      >
        <Tab label="Preview" value="preview" leftIcon={<Eye size={13} aria-hidden="true" />}>
          <WindowFrame title={title} trailing={trailing} stageClassName="p-3 sm:p-5">
            {children}
          </WindowFrame>
        </Tab>
        <Tab label="Code" value="code" leftIcon={<Code2 size={13} aria-hidden="true" />}>
          <CodeBlock code={code} language="tsx" title={codeTitle} />
        </Tab>
      </Tabs>

      {tip ? (
        <Paragraph size="xs" className="mt-3 text-xs leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground">Tip: </span>
          {tip}
        </Paragraph>
      ) : null}
    </section>
  );
};
