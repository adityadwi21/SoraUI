import {
  createContext,
  forwardRef,
  useContext,
  type CSSProperties,
} from "react";
import { Legend, ResponsiveContainer, Tooltip } from "recharts";
import { cx } from "../../utils/part";
import type {
  ChartConfig,
  ChartContainerProps,
  ChartLegendContentProps,
  ChartTooltipContentProps,
} from "./chart.types";

const ChartContext = createContext<ChartConfig>({});

/** How many colors the palette has. They are never repeated. */
const PALETTE_SIZE = 5;

/**
 * Sizes a Recharts chart and gives every series a color as a CSS variable:
 * the series `desktop` is drawn with `var(--color-desktop)`.
 */
export const ChartContainer = forwardRef<HTMLDivElement, ChartContainerProps>(
  ({ config, className, style, children, ...props }, ref) => {
    const colors = Object.fromEntries(
      Object.entries(config).map(([key, { color }], index) => [
        `--color-${key}`,
        color ??
          (index < PALETTE_SIZE
            ? `var(--sora-chart-${index + 1})`
            : "var(--ui-muted-foreground)"),
      ]),
    );
    return (
      <ChartContext.Provider value={config}>
        <div
          ref={ref}
          className={cx("sora-chart", className)}
          style={{ ...colors, ...style } as CSSProperties}
          {...props}
        >
          <ResponsiveContainer initialDimension={{ width: 320, height: 200 }}>
            {children}
          </ResponsiveContainer>
        </div>
      </ChartContext.Provider>
    );
  },
);
ChartContainer.displayName = "ChartContainer";

type Entry = { dataKey?: unknown; name?: unknown; payload?: unknown };

/** The key of an entry in the config: a field of its row, or its data key. */
function getKey({ dataKey, name, payload }: Entry, nameKey?: string): string {
  const row = payload as Record<string, unknown> | undefined;
  return String((nameKey && row?.[nameKey]) ?? dataKey ?? name ?? "");
}

export const ChartTooltipContent = forwardRef<
  HTMLDivElement,
  ChartTooltipContentProps
>(
  (
    {
      active,
      payload,
      label,
      className,
      indicator = "dot",
      hideLabel = false,
      hideIndicator = false,
      labelFormatter,
      valueFormatter,
      nameKey,
    },
    ref,
  ) => {
    const config = useContext(ChartContext);
    if (!active || !payload?.length) return null;

    const title = labelFormatter
      ? labelFormatter(label)
      : (config[String(label)]?.label ?? label);

    return (
      <div ref={ref} className={cx("sora-chart__tooltip", className)}>
        {!hideLabel && title !== undefined && (
          <div className="sora-chart__tooltip-label">{title}</div>
        )}
        {payload
          .filter((item) => item.type !== "none")
          .map((item) => {
            const key = getKey(item, nameKey);
            const Icon = config[key]?.icon;
            const value = item.value as number | string;
            const row = item.payload as { fill?: string } | undefined;
            return (
              <div
                key={item.graphicalItemId + key}
                className="sora-chart__tooltip-row"
              >
                {Icon ? (
                  <Icon />
                ) : (
                  !hideIndicator && (
                    <span
                      className={`sora-chart__indicator sora-chart__indicator--${indicator}`}
                      style={{ color: row?.fill ?? item.color }}
                    />
                  )
                )}
                <span className="sora-chart__tooltip-name">
                  {config[key]?.label ?? item.name}
                </span>
                <span className="sora-chart__tooltip-value">
                  {valueFormatter
                    ? valueFormatter(value, key)
                    : typeof value === "number"
                      ? value.toLocaleString()
                      : value}
                </span>
              </div>
            );
          })}
      </div>
    );
  },
);
ChartTooltipContent.displayName = "ChartTooltipContent";

export const ChartLegendContent = forwardRef<
  HTMLUListElement,
  ChartLegendContentProps
>(
  (
    { payload, verticalAlign = "bottom", className, hideIcon = false, nameKey },
    ref,
  ) => {
    const config = useContext(ChartContext);
    if (!payload?.length) return null;
    return (
      <ul
        ref={ref}
        className={cx(
          "sora-chart__legend",
          verticalAlign === "top" && "sora-chart__legend--top",
          className,
        )}
      >
        {payload
          .filter((item) => item.type !== "none")
          .map((item) => {
            const key = getKey({ ...item, name: item.value }, nameKey);
            const Icon = config[key]?.icon;
            return (
              <li key={key} className="sora-chart__legend-item">
                {Icon && !hideIcon ? (
                  <Icon />
                ) : (
                  <span
                    className="sora-chart__indicator sora-chart__indicator--dot"
                    style={{ color: item.color }}
                  />
                )}
                {config[key]?.label ?? item.value}
              </li>
            );
          })}
      </ul>
    );
  },
);
ChartLegendContent.displayName = "ChartLegendContent";

export { Tooltip as ChartTooltip, Legend as ChartLegend };
export type * from "./chart.types";
