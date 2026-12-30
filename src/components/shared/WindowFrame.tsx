import type { ReactNode } from "react";
import { Div, Stack, Text } from "kalki-ui";

interface WindowFrameProps {
  title?: string;
  trailing?: ReactNode;
  children: ReactNode;
  className?: string;
  stageClassName?: string;
}

/**
 * macOS-inspired showcase window chrome matching Kalki UI documentation standards.
 */
export function WindowFrame({
  title,
  trailing,
  children,
  className = "",
  stageClassName = "",
}: WindowFrameProps) {
  return (
    <Div className={`docs-window transition-none ${className}`}>
      <Div className="docs-window-bar rounded-none bg-transparent transition-none">
        <Stack direction="row" alignItems="center" spacing={7}>
          <Div className="docs-window-dot rounded-full bg-[#ff5f57] transition-none" aria-hidden="true" />
          <Div className="docs-window-dot rounded-full bg-[#febc2e] transition-none" aria-hidden="true" />
          <Div className="docs-window-dot rounded-full bg-[#28c840] transition-none" aria-hidden="true" />
          {title ? (
            <Text size="xs" className="ml-2 truncate font-medium text-muted-foreground">
              {title}
            </Text>
          ) : null}
        </Stack>
        {trailing ? (
          <Div className="flex flex-wrap items-center gap-1.5 rounded-none bg-transparent transition-none">
            {trailing}
          </Div>
        ) : null}
      </Div>
      <Div className={`docs-demo-stage-dots rounded-none p-3 transition-none sm:p-5 ${stageClassName}`}>
        {children}
      </Div>
    </Div>
  );
}
