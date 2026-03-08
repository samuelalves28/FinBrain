import { Stack as MantineStack } from "@mantine/core";
import type { StackProps } from "@mantine/core";

export default function SectionContent(props: StackProps) {
  return <MantineStack gap="sm" {...props} />;
}
