import type {
  ComponentType,
  HTMLAttributes,
  ReactElement,
  ReactNode,
} from "react";
import type { DefaultLegendContentProps, TooltipContentProps } from "recharts";

/** Names and colors of the series, by their data key. */
export type ChartConfig = Record<
  string,
  {
    label?: ReactNode | undefined;
    /** Any CSS color. Without it the series takes the next palette color. */
    color?: string | undefined;
    icon?: ComponentType | undefined;
  }
>;

export interface ChartContainerProps extends HTMLAttributes<HTMLDivElement> {
  config: ChartConfig;
  /** One Recharts chart, such as BarChart. */
  children: ReactElement;
}
export interface ChartTooltipContentProps extends Partial<
  Pick<TooltipContentProps, "active" | "payload" | "label">
> {
  className?: string | undefined;
  /** The shape beside each name. */
  indicator?: "dot" | "line" | "dashed" | undefined;
  hideLabel?: boolean | undefined;
  hideIndicator?: boolean | undefined;
  labelFormatter?:
    ((label: string | number | undefined) => ReactNode) | undefined;
  valueFormatter?:
    ((value: number | string, key: string) => ReactNode) | undefined;
  /** The field that names each entry, for charts where every slice is a row. */
  nameKey?: string | undefined;
}
export interface ChartLegendContentProps extends Pick<
  DefaultLegendContentProps,
  "payload" | "verticalAlign"
> {
  className?: string | undefined;
  hideIcon?: boolean | undefined;
  nameKey?: string | undefined;
}
