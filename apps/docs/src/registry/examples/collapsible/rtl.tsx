import { ChevronDown } from "lucide-react";
import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  DirectionProvider,
} from "@soraui/react";

export default function CollapsibleRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Collapsible style={{ width: "100%", maxWidth: "20rem" }}>
        <CollapsibleTrigger asChild>
          <Button variant="outline">
            تفاصيل الطلب <ChevronDown size={16} />
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <p>قهوة عربية، كوبان.</p>
        </CollapsibleContent>
      </Collapsible>
    </DirectionProvider>
  );
}
