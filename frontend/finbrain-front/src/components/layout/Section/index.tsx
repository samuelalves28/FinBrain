import { Paper as MantinePaper } from "@mantine/core";
import type { PaperProps } from "@mantine/core";

export default function Section(props: PaperProps) {
  return <MantinePaper p="md" withBorder {...props} />;
}
