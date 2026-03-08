import { Space as MantineSpace } from "@mantine/core";
import type { SpaceProps } from "@mantine/core";

export default function Spacer(props: SpaceProps) {
  return <MantineSpace {...props} />;
}
