import { Skeleton as MantineSkeleton } from "@mantine/core";
import type { SkeletonProps } from "@mantine/core";

export default function Skeleton(props: SkeletonProps) {
  return <MantineSkeleton {...props} />;
}
