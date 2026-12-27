import {
  DirectionProvider,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@soraui/react";

export default function HoverCardRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <HoverCard>
        <HoverCardTrigger>قهوة الصباح</HoverCardTrigger>
        <HoverCardContent style={{ padding: "1rem", maxWidth: "16rem" }}>
          تحميص فاتح مع نكهة الحمضيات.
        </HoverCardContent>
      </HoverCard>
    </DirectionProvider>
  );
}
