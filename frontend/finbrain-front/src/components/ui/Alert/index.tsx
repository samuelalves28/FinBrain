import { Alert as MantineAlert } from "@mantine/core";
import type { AlertProps } from "@mantine/core";

export default function Alert(props: AlertProps) {
  return <MantineAlert {...props} />;
}
