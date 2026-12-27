import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@soraui/react/chart";

const data = [
  { month: "Jan", coffee: 120, tea: 60 },
  { month: "Feb", coffee: 150, tea: 70 },
  { month: "Mar", coffee: 140, tea: 90 },
  { month: "Apr", coffee: 180, tea: 80 },
  { month: "May", coffee: 210, tea: 110 },
];
const config = {
  coffee: { label: "Coffee" },
  tea: { label: "Tea" },
} satisfies ChartConfig;

export default function ChartAreaExample() {
  return (
    <ChartContainer
      config={config}
      style={{ maxWidth: "36rem" }}
      role="group"
      aria-label="Kilograms sold per month"
    >
      <AreaChart data={data} margin={{ left: 12, right: 12 }}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <ChartTooltip
          content={
            <ChartTooltipContent valueFormatter={(value) => `${value} kg`} />
          }
        />
        <ChartLegend content={<ChartLegendContent />} />
        <Area
          dataKey="coffee"
          stackId="sold"
          type="monotone"
          stroke="var(--color-coffee)"
          fill="var(--color-coffee)"
          fillOpacity={0.25}
          strokeWidth={2}
        />
        <Area
          dataKey="tea"
          stackId="sold"
          type="monotone"
          stroke="var(--color-tea)"
          fill="var(--color-tea)"
          fillOpacity={0.25}
          strokeWidth={2}
        />
      </AreaChart>
    </ChartContainer>
  );
}
