import { useState } from "react";
import { Bubble, BubbleContent, Button } from "@soraui/react";

export default function BubbleCollapsibleExample() {
  const [open, setOpen] = useState(false);
  const text =
    "Heat the water to 93 degrees. Rinse the filter. Add 15 grams of coffee and pour in 30 grams of water. Wait for 30 seconds, then pour the rest slowly in circles.";

  return (
    <Bubble variant="muted" style={{ maxWidth: "24rem" }}>
      <BubbleContent>
        {open ? text : `${text.slice(0, 60)}...`}{" "}
        <Button
          variant="link"
          size="sm"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "Show less" : "Show more"}
        </Button>
      </BubbleContent>
    </Bubble>
  );
}
