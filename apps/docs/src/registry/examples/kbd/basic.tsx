import { Kbd, KbdGroup } from "@soraui/react";

export default function KbdBasicExample() {
  return (
    <KbdGroup>
      <Kbd>Ctrl</Kbd>
      <span>+</span>
      <Kbd>K</Kbd>
    </KbdGroup>
  );
}
