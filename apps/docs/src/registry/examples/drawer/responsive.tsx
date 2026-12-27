import { useMediaQuery } from "@soraui/hooks";
import {
  Button,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerContent,
  DrawerHandle,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Field,
  FieldLabel,
  Input,
} from "@soraui/react";

const form = (
  <Field>
    <FieldLabel htmlFor="responsive-name">Name</FieldLabel>
    <Input id="responsive-name" defaultValue="Rina" />
  </Field>
);

export default function DrawerResponsiveExample() {
  const isWide = useMediaQuery("(min-width: 768px)");
  const trigger = <Button variant="outline">Edit profile</Button>;
  if (isWide)
    return (
      <Dialog>
        <DialogTrigger asChild>{trigger}</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
          </DialogHeader>
          {form}
        </DialogContent>
      </Dialog>
    );

  return (
    <Drawer side="bottom">
      <DrawerTrigger asChild>{trigger}</DrawerTrigger>
      <DrawerContent>
        <DrawerHandle />
        <DrawerHeader>
          <DrawerTitle>Edit profile</DrawerTitle>
        </DrawerHeader>
        {form}
      </DrawerContent>
    </Drawer>
  );
}
