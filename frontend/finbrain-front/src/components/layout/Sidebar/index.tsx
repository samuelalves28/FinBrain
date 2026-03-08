import { AppShell } from "@mantine/core";
import type { AppShellNavbarProps } from "@mantine/core";

export default function Sidebar(props: AppShellNavbarProps) {
  return <AppShell.Navbar {...props} />;
}
