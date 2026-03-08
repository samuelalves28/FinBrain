import { Notification as MantineNotification } from "@mantine/core";
import type { NotificationProps } from "@mantine/core";

export default function Toast(props: NotificationProps) {
  return <MantineNotification {...props} />;
}
