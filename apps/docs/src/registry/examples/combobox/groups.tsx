import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
} from "@soraui/react";

export default function ComboboxGroupsExample() {
  return (
    <Combobox aria-label="Time zone" style={{ maxWidth: "280px" }}>
      <ComboboxInput placeholder="Find a time zone" />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No time zone found.</ComboboxEmpty>
          <ComboboxGroup>
            <ComboboxLabel>Indonesia</ComboboxLabel>
            <ComboboxItem value="Jakarta">Jakarta</ComboboxItem>
            <ComboboxItem value="Makassar">Makassar</ComboboxItem>
            <ComboboxItem value="Jayapura">Jayapura</ComboboxItem>
          </ComboboxGroup>
          <ComboboxSeparator />
          <ComboboxGroup>
            <ComboboxLabel>Nearby</ComboboxLabel>
            <ComboboxItem value="Singapore">Singapore</ComboboxItem>
            <ComboboxItem value="Darwin">Darwin</ComboboxItem>
          </ComboboxGroup>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
