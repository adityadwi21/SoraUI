import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@soraui/react";

export default function InputGroupButtonExample() {
  const [visible, setVisible] = useState(false);

  return (
    <InputGroup style={{ maxWidth: "20rem" }}>
      <InputGroupInput
        aria-label="Password"
        type={visible ? "text" : "password"}
        defaultValue="kopi-susu"
      />
      <InputGroupAddon align="inline-end">
        <InputGroupButton
          size="icon-xs"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible(!visible)}
        >
          {visible ? <EyeOff size={14} /> : <Eye size={14} />}
        </InputGroupButton>
      </InputGroupAddon>
    </InputGroup>
  );
}
