import { Group } from "@mantine/core";
import type { GroupProps } from "@mantine/core";

export default function PageFooter(props: GroupProps) {
  return <Group justify="flex-end" {...props} />;
}
