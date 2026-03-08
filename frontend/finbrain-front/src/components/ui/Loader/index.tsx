import { Loader as MantineLoader } from "@mantine/core";
import type { LoaderProps } from "@mantine/core";

export default function Loader(props: LoaderProps) {
  return <MantineLoader {...props} />;
}
