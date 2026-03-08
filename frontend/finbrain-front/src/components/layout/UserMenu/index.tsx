import { Menu, Avatar, Group, Text } from "@mantine/core";
import type { MenuProps } from "@mantine/core";
import type { ReactNode } from "react";

interface UserMenuProps extends MenuProps {
  name?: string;
  avatarSrc?: string;
  children?: ReactNode;
}

export default function UserMenu({
  name,
  avatarSrc,
  children,
  ...props
}: UserMenuProps) {
  return (
    <Menu {...props}>
      <Menu.Target>
        <Group gap="xs">
          <Avatar src={avatarSrc} radius="xl" size="sm" />
          {name && (
            <Text size="sm" fw={500}>
              {name}
            </Text>
          )}
        </Group>
      </Menu.Target>
      <Menu.Dropdown>{children}</Menu.Dropdown>
    </Menu>
  );
}
