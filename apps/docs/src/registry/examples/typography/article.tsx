import { Typography } from "@soraui/react";

export default function TypographyArticleExample() {
  return (
    <article style={{ display: "grid", gap: "1rem", maxWidth: "480px" }}>
      <Typography variant="h2">Brewing for a crowd</Typography>
      <Typography variant="lead">
        One pot, eight cups, no bitter last pour.
      </Typography>
      <Typography>
        Use 60 grams of coffee for each liter of water, and grind it a little
        coarser than usual. Larger batches brew longer.
      </Typography>
      <Typography variant="h4" as="h3">
        Before you start
      </Typography>
      <Typography>
        Warm the pot first. Set the kettle to{" "}
        <Typography variant="code">94 °C</Typography>.
      </Typography>
    </article>
  );
}
