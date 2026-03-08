import { Container as MantineContainer } from "@mantine/core";
import type { ContainerProps } from "@mantine/core";

export default function PageContainer(props: ContainerProps) {
  return <MantineContainer {...props} />;
}
