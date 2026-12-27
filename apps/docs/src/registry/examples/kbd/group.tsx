import { Kbd, KbdGroup } from "@soraui/react";

export default function KbdGroupExample() {
  return (
    <p style={{ margin: 0, fontSize: "0.875rem" }}>
      Press{" "}
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>Shift</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>{" "}
      to open the menu.
    </p>
  );
}
