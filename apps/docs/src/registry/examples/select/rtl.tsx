import {
  DirectionProvider,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@soraui/react";

export default function SelectRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Select placeholder="اختر فاكهة">
        <SelectTrigger aria-label="الفاكهة" style={{ maxWidth: "14rem" }}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="mango">مانجو</SelectItem>
          <SelectItem value="banana">موز</SelectItem>
        </SelectContent>
      </Select>
    </DirectionProvider>
  );
}
