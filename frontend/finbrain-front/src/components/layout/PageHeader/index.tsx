import { Group, Stack, Text, Title } from "@mantine/core";
import type { GroupProps } from "@mantine/core";
import type { ReactNode } from "react";

interface PageHeaderProps extends GroupProps {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
}

export default function PageHeader({
  title,
  subtitle,
  actions,
  ...props
}: PageHeaderProps) {
  return (
    <Group justify="space-between" {...props}>
      <Stack gap={2}>
        {title && <Title order={3}>{title}</Title>}
        {subtitle && (
          <Text c="dimmed" size="sm">
            {subtitle}
          </Text>
        )}
      </Stack>
      {actions && <Group gap="xs">{actions}</Group>}
    </Group>
  );
}
