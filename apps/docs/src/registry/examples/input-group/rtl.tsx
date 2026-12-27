import { Search } from "lucide-react";
import {
  DirectionProvider,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@soraui/react";

export default function InputGroupRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <InputGroup style={{ maxWidth: "20rem" }}>
        <InputGroupAddon>
          <Search size={16} />
        </InputGroupAddon>
        <InputGroupInput aria-label="بحث" placeholder="ابحث..." />
        <InputGroupAddon align="inline-end">12 نتيجة</InputGroupAddon>
      </InputGroup>
    </DirectionProvider>
  );
}
