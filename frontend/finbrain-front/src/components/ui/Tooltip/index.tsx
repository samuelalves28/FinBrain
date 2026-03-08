import { Tooltip as MantineTooltip } from "@mantine/core";
import type { TooltipProps } from "@mantine/core";

export default function Tooltip(props: TooltipProps) {
  return <MantineTooltip {...props} />;
}
