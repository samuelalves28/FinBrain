import { Modal as MantineModal } from "@mantine/core";
import type { ModalProps } from "@mantine/core";

export default function Modal(props: ModalProps) {
  return <MantineModal {...props} />;
}
