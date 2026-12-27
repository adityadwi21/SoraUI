import { Pie, PieChart } from "recharts";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@soraui/react/chart";

const data = [
  { size: "small", cups: 275 },
  { size: "medium", cups: 420 },
  { size: "large", cups: 187 },
].map((row) => ({ ...row, fill: `var(--color-${row.size})` }));
const config = {
  small: { label: "Small" },
  medium: { label: "Medium" },
  large: { label: "Large" },
} satisfies ChartConfig;

export default function ChartDonutExample() {
  return (
    <ChartContainer
      config={config}
      style={{ maxWidth: "20rem", aspectRatio: "1" }}
      role="group"
      aria-label="Cups sold by size"
    >
      <PieChart>
        <ChartTooltip
          content={<ChartTooltipContent nameKey="size" hideLabel />}
        />
        <ChartLegend
          itemSorter={null}
          content={<ChartLegendContent nameKey="size" />}
        />
        <Pie
          data={data}
          dataKey="cups"
          nameKey="size"
          innerRadius="60%"
          stroke="var(--ui-background)"
          strokeWidth={2}
        />
      </PieChart>
    </ChartContainer>
  );
}
