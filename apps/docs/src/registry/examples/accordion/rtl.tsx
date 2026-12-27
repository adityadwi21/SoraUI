import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  DirectionProvider,
} from "@soraui/react";

export default function AccordionRtlExample() {
  return (
    <DirectionProvider dir="rtl">
      <Accordion
        type="single"
        collapsible
        defaultValue="shipping"
        style={{ width: "100%", maxWidth: "28rem" }}
      >
        <AccordionItem value="shipping">
          <AccordionTrigger>متى يصل طلبي؟</AccordionTrigger>
          <AccordionContent>يصل الطلب خلال ثلاثة أيام عمل.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="returns">
          <AccordionTrigger>هل يمكنني إرجاع الطلب؟</AccordionTrigger>
          <AccordionContent>نعم، خلال ثلاثين يومًا.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </DirectionProvider>
  );
}
