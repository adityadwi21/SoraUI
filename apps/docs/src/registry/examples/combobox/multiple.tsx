import { useState } from "react";
import {
  Combobox,
  ComboboxChip,
  ComboboxChipDelete,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
} from "@soraui/react";

export default function ComboboxMultiple() {
  const toppings = ["Boba", "Grass jelly", "Pudding", "Red bean"];
  const [picked, setPicked] = useState<string[]>(["Boba"]);

  return (
    <Combobox
      multiple
      items={toppings}
      value={picked}
      onValueChange={setPicked}
      style={{ maxWidth: "320px" }}
    >
      <ComboboxChips>
        {picked.map((topping) => (
          <ComboboxChip key={topping} value={topping}>
            {topping}
            <ComboboxChipDelete aria-label={`Remove ${topping}`} />
          </ComboboxChip>
        ))}
        <ComboboxChipsInput aria-label="Toppings" placeholder="Add a topping" />
      </ComboboxChips>
      <ComboboxContent>
        <ComboboxList>
          {(topping: string) => (
            <ComboboxItem key={topping} value={topping}>
              {topping}
            </ComboboxItem>
          )}
        </ComboboxList>
        <ComboboxEmpty>No topping found.</ComboboxEmpty>
      </ComboboxContent>
    </Combobox>
  );
}
