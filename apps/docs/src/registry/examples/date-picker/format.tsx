import { DatePicker } from "@soraui/react";

export default function DatePickerFormatExample() {
  return (
    <DatePicker
      defaultValue={new Date(2027, 7, 17)}
      formatDate={(date) =>
        date
          ? date.toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })
          : ""
      }
      style={{ maxWidth: "280px" }}
    />
  );
}
