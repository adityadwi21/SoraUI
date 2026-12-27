import { Bar, BarChart, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@soraui/react/chart";

const data = [
  { quarter: "Q1", sales: 40 },
  { quarter: "Q2", sales: 55 },
  { quarter: "Q3", sales: 48 },
  { quarter: "Q4", sales: 70 },
];
const config = {
  sales: { label: "Sales", color: "var(--ui-primary)" },
} satisfies ChartConfig;

export default function ChartColorsExample() {
  return (
    <ChartContainer
      config={config}
      style={{ maxWidth: "28rem" }}
      role="group"
      aria-label="Sales per quarter"
    >
      <BarChart data={data}>
        <XAxis
          dataKey="quarter"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <ChartTooltip content={<ChartTooltipContent hideLabel />} />
        <Bar
          dataKey="sales"
          fill="var(--color-sales)"
          radius={[4, 4, 0, 0]}
          maxBarSize={24}
        />
      </BarChart>
    </ChartContainer>
  );
}
