import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@soraui/react/chart";

const data = [
  { month: "Jan", online: 186, shop: 80 },
  { month: "Feb", online: 305, shop: 200 },
  { month: "Mar", online: 237, shop: 120 },
  { month: "Apr", online: 173, shop: 190 },
  { month: "May", online: 209, shop: 130 },
  { month: "Jun", online: 214, shop: 140 },
];
const config = {
  online: { label: "Online" },
  shop: { label: "In the shop" },
} satisfies ChartConfig;

export default function ChartBasicExample() {
  return (
    <ChartContainer
      config={config}
      style={{ maxWidth: "36rem" }}
      role="group"
      aria-label="Orders per month, online and in the shop"
    >
      <BarChart data={data} barGap={2}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar
          dataKey="online"
          fill="var(--color-online)"
          radius={[4, 4, 0, 0]}
          maxBarSize={24}
        />
        <Bar
          dataKey="shop"
          fill="var(--color-shop)"
          radius={[4, 4, 0, 0]}
          maxBarSize={24}
        />
      </BarChart>
    </ChartContainer>
  );
}
