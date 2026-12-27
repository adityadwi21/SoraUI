import { useState } from "react";
import { Field, FieldDescription, FieldTitle, Slider } from "@soraui/react";

export default function FieldSliderExample() {
  const [range, setRange] = useState([100, 400]);

  return (
    <Field style={{ maxWidth: "22rem" }}>
      <FieldTitle id="price-title">Price</FieldTitle>
      <FieldDescription>
        From Rp {range[0]}.000 to Rp {range[1]}.000
      </FieldDescription>
      <Slider
        value={range}
        onValueChange={setRange}
        max={500}
        step={10}
        thumbLabels={["Lowest price", "Highest price"]}
      />
    </Field>
  );
}
