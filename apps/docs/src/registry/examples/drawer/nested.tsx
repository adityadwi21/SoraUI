import {
  Button,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Textarea,
} from "@soraui/react";

export default function DrawerNestedExample() {
  return (
    <Drawer side="bottom">
      <DrawerTrigger asChild>
        <Button variant="outline">Open</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Your order</DrawerTitle>
          <DrawerDescription>Two cups of coffee.</DrawerDescription>
        </DrawerHeader>
        <Drawer side="bottom">
          <DrawerTrigger asChild>
            <Button variant="outline">Add a note</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Add a note</DrawerTitle>
              <DrawerDescription>
                The barista reads it before starting.
              </DrawerDescription>
            </DrawerHeader>
            <Textarea aria-label="Note" />
          </DrawerContent>
        </Drawer>
      </DrawerContent>
    </Drawer>
  );
}
