import { Textarea } from "@soraui/react";

export default function TextareaDisabledExample() {
  return (
    <Textarea
      aria-label="Note"
      defaultValue="This order has shipped."
      disabled
      style={{ maxWidth: "360px" }}
    />
  );
}
