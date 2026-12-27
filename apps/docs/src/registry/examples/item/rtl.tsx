import { ShieldAlert } from "lucide-react";
import {
  Button,
  DirectionProvider,
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@soraui/react";

export default function ItemRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Item variant="outline" style={{ maxWidth: "26rem" }}>
        <ItemMedia variant="icon">
          <ShieldAlert size={18} />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>تسجيل دخول جديد</ItemTitle>
          <ItemDescription>من جهاز لم تستخدمه من قبل.</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button size="sm" variant="outline">
            مراجعة
          </Button>
        </ItemActions>
      </Item>
    </DirectionProvider>
  );
}
