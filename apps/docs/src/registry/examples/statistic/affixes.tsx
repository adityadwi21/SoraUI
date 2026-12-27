import { Statistic } from "@soraui/react";

export default function StatisticAffixesExample() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
      <Statistic title="Sales today" prefix="Rp" value="4.250.000" />
      <Statistic title="On-time deliveries" value="96" suffix="%" />
    </div>
  );
}
