import { Stack, Text, Title } from "@mantine/core";
import type { StackProps } from "@mantine/core";
import type { ReactNode } from "react";

interface EmptyStateProps extends StackProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
}

export default function EmptyState({
  title,
  description,
  icon,
  action,
  ...props
}: EmptyStateProps) {
  return (
    <Stack align="center" justify="center" gap="sm" {...props}>
      {icon}
      {title && <Title order={4}>{title}</Title>}
      {description && <Text c="dimmed">{description}</Text>}
      {action}
    </Stack>
  );
}
