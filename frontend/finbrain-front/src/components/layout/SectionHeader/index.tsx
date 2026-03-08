import { Group, Text, Title } from "@mantine/core";
import type { GroupProps } from "@mantine/core";
import type { ReactNode } from "react";

interface SectionHeaderProps extends GroupProps {
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
}

export default function SectionHeader({
  title,
  subtitle,
  actions,
  ...props
}: SectionHeaderProps) {
  return (
    <Group justify="space-between" {...props}>
      <div>
        {title && <Title order={5}>{title}</Title>}
        {subtitle && (
          <Text c="dimmed" size="xs">
            {subtitle}
          </Text>
        )}
      </div>
      {actions}
    </Group>
  );
}
