import { AppShell as MantineAppShell } from "@mantine/core";
import type { AppShellProps } from "@mantine/core";

export default function AppLayout(props: AppShellProps) {
  return <MantineAppShell {...props} />;
}
