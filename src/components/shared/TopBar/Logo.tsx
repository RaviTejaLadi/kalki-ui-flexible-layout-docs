import { Div, Stack, Text } from "kalki-ui";
import { LayoutGrid } from "lucide-react";

const Logo = () => {
  return (
    <Stack direction="row" alignItems="center" spacing={10}>
      <Div className="docs-brand-mark rounded-[0.55rem] p-0 transition-none" aria-hidden="true">
        <LayoutGrid size={14} strokeWidth={2.2} />
      </Div>
      <Stack direction="column" className="leading-none">
        <Text
          size="sm"
          className="text-sm font-semibold leading-none tracking-[-0.02em] text-foreground"
        >
          Kalki UI
        </Text>
        <Text
          size="xs"
          className="mt-0.5 text-[0.6rem] font-medium uppercase leading-none tracking-[0.14em] text-muted-foreground"
        >
          Flexible Layout
        </Text>
      </Stack>
    </Stack>
  );
};

export default Logo;
