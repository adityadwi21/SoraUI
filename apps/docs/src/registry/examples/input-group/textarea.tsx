import { ArrowUp, Plus } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@soraui/react";

export default function InputGroupTextareaExample() {
  return (
    <InputGroup style={{ maxWidth: "26rem" }}>
      <InputGroupTextarea
        aria-label="Message"
        placeholder="Ask, search or chat..."
      />
      <InputGroupAddon align="block-end">
        <InputGroupButton
          size="icon-xs"
          variant="outline"
          aria-label="Add a file"
        >
          <Plus size={14} />
        </InputGroupButton>
        <InputGroupText style={{ marginInlineStart: "auto" }}>
          52% used
        </InputGroupText>
        <InputGroupButton size="icon-xs" variant="primary" aria-label="Send">
          <ArrowUp size={14} />
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
