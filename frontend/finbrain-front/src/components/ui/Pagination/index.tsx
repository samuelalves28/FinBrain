import { Pagination as MantinePagination } from "@mantine/core";
import type { PaginationProps } from "@mantine/core";

export default function Pagination(props: PaginationProps) {
  return <MantinePagination {...props} />;
}
