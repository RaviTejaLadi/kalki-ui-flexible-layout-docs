import * as React from "react";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Badge, Button, ButtonIcon, ButtonText, Div, Text } from "kalki-ui";

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = "tsx",
  title,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Div className="docs-code-frame transition-none">
      <Div className="docs-code-header rounded-none bg-transparent transition-none">
        <Div className="flex items-center gap-2 bg-transparent">
          <span className="docs-dot-row" aria-hidden="true">
            <span className="docs-win-dot bg-[#ff5f57]" />
            <span className="docs-win-dot bg-[#febc2e]" />
            <span className="docs-win-dot bg-[#28c840]" />
          </span>
          {title ? (
            <Text size="xs" className="ml-1 font-mono text-xs text-muted-foreground">
              {title}
            </Text>
          ) : null}
        </Div>
        <Div className="flex items-center gap-2 bg-transparent">
          <Badge size="sm" variant="secondary" pill>
            {language}
          </Badge>
          <Button
            size="xs"
            variant={copied ? "success" : "outline"}
            onClick={handleCopy}
            aria-label={copied ? "Code copied" : "Copy code"}
          >
            <ButtonIcon>{copied ? <Check size={12} /> : <Copy size={12} />}</ButtonIcon>
            <ButtonText>{copied ? "Copied" : "Copy"}</ButtonText>
          </Button>
        </Div>
      </Div>
      <pre className="docs-code-pre">
        <code>{code}</code>
      </pre>
    </Div>
  );
};
