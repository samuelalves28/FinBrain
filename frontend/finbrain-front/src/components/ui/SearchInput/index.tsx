import { TextInput as MantineTextInput } from "@mantine/core";
import type { TextInputProps } from "@mantine/core";

export default function SearchInput(props: TextInputProps) {
  return <MantineTextInput type="search" {...props} />;
}
