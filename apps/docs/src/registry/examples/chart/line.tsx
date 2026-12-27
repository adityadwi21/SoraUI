import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@soraui/react/chart";

const data = [
  { day: "Mon", visitors: 220 },
  { day: "Tue", visitors: 260 },
  { day: "Wed", visitors: 240 },
  { day: "Thu", visitors: 310 },
  { day: "Fri", visitors: 390 },
  { day: "Sat", visitors: 520 },
  { day: "Sun", visitors: 480 },
];
const config = { visitors: { label: "Visitors" } } satisfies ChartConfig;

export default function ChartLineExample() {
  return (
    <ChartContainer
      config={config}
      style={{ maxWidth: "36rem" }}
      role="group"
      aria-label="Visitors per day this week"
    >
      <LineChart data={data} margin={{ left: 12, right: 12 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis width={36} tickLine={false} axisLine={false} />
        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
        <Line
          dataKey="visitors"
          type="monotone"
          stroke="var(--color-visitors)"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 5 }}
        />
      </LineChart>
    </ChartContainer>
  );
}
