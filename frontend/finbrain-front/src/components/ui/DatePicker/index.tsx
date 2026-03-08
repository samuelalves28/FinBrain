import { TextInput as MantineTextInput } from "@mantine/core";
import type { TextInputProps } from "@mantine/core";

export default function DatePicker(props: TextInputProps) {
  return <MantineTextInput type="date" {...props} />;
}
