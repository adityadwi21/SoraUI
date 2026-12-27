import { Combobox } from "@soraui/react";

export default function ComboboxDescriptionsExample() {
  return (
    <Combobox
      aria-label="Role"
      placeholder="Choose a role"
      options={[
        {
          value: "viewer",
          label: "Viewer",
          description: "Can read everything",
        },
        { value: "editor", label: "Editor", description: "Can change pages" },
        {
          value: "owner",
          label: "Owner",
          description: "Can also manage billing",
        },
      ]}
      style={{ maxWidth: "280px" }}
    />
  );
}
