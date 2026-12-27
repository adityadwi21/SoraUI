import { Statistic } from "@soraui/react";

export default function StatisticCardExample() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
        gap: "1rem",
        width: "100%",
      }}
    >
      <Statistic
        title="Visitors"
        value="8,412"
        trend="up"
        trendValue="6% vs May"
      />
      <Statistic title="Orders" value="391" trend="up" trendValue="2% vs May" />
      <Statistic
        title="Returns"
        value="14"
        trend="down"
        trendValue="5 fewer than May"
      />
    </div>
  );
}
