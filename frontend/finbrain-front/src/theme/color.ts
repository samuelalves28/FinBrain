import type { MantineColorsTuple } from '@mantine/core';

export const green: MantineColorsTuple = [
  '#f5fcf7',
  '#e4f6e7',
  '#c6eccd',
  '#a7e2b2',
  '#89d897',
  '#6ace7c',
  '#45B857',
  '#2d863d',
  '#20602b',
  '#133a1a',
];

export const gray: MantineColorsTuple = [
  '#fafafa',
  '#f3f5f7',
  '#eceef0',
  '#E0E7EB',
  '#CED4DA',
  '#9A9A92',
  '#7F7F7A',
  '#666662',
  '#565652',
  '#3D3D3A',
];

export const yellow: MantineColorsTuple = [
  '#fff9e6',
  '#fff3cc',
  '#ffe599',
  '#ffd666',
  '#ffc940',
  '#FFC107',
  '#e6ad06',
  '#cc9a05',
  '#b38704',
  '#997303',
];

export const blue: MantineColorsTuple = [
  '#e6f2ff',
  '#cce5ff',
  '#99cbff',
  '#66b0ff',
  '#3399ff',
  '#0080ff',
  '#0073e6',
  '#0066cc',
  '#0059b3',
  '#004c99',
];

export const red: MantineColorsTuple = [
  '#ffebee',
  '#ffcdd2',
  '#ef9a9a',
  '#e57373',
  '#ef5350',
  '#f44336',
  '#e53935',
  '#d32f2f',
  '#c62828',
  '#b71c1c',
];

export const purple: MantineColorsTuple = [
  '#f8e9fc',
  '#f1d0f8',
  '#e7aaf1',
  '#db80ea',
  '#cf5ee2',
  '#c544de',
  '#BE4BDB',
  '#a93cc4',
  '#9332aa',
  '#7b278f',
];

export const orange: MantineColorsTuple = [
  '#fff3e0',
  '#ffe0b2',
  '#ffcc80',
  '#ffb74d',
  '#ffa726',
  '#ff9800',
  '#fb8c00',
  '#f57c00',
  '#ef6c00',
  '#e65100',
];

export const colors = {
  green: green,
  gray: gray,
  yellow: yellow,
  blue: blue,
  red: red,
  purple: purple,
  orange: orange,
} as const;

export const colorConfig = {
  black: '#111112',
  white: '#ffffff',
  primaryColor: 'blue' as const,
} as const;

export type Colors = typeof colors;

export default colors;
