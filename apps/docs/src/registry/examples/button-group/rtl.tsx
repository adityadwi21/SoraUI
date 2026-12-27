import { Button, ButtonGroup, DirectionProvider } from "@soraui/react";

export default function ButtonGroupRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <ButtonGroup>
        <Button variant="outline">أرشفة</Button>
        <Button variant="outline">إبلاغ</Button>
        <Button variant="outline">تأجيل</Button>
      </ButtonGroup>
    </DirectionProvider>
  );
}
