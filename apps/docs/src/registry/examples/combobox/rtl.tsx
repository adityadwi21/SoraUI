import { Combobox } from "@soraui/react";

export default function ComboboxRtlExample() {
  return (
    <Combobox
      dir="rtl"
      aria-label="المدينة"
      placeholder="اختر مدينة"
      emptyText="لا توجد نتائج"
      options={[
        { value: "cairo", label: "القاهرة" },
        { value: "riyadh", label: "الرياض" },
      ]}
      style={{ maxWidth: "20rem" }}
    />
  );
}
