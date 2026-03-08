import { Stack as MantineStack } from "@mantine/core";
import type { StackProps } from "@mantine/core";

export default function PageLayout(props: StackProps) {
  return <MantineStack {...props} />;
}
