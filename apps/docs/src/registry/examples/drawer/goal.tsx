import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@soraui/react";

export default function DrawerGoal() {
  const [cups, setCups] = useState(8);

  return (
    <Drawer side="bottom">
      <DrawerTrigger asChild>
        <Button variant="outline">Set water goal</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Daily water goal</DrawerTitle>
          <DrawerDescription>Cups of 250 ml.</DrawerDescription>
        </DrawerHeader>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "1.5rem",
            padding: "1rem 0",
          }}
        >
          <Button
            variant="outline"
            size="icon"
            aria-label="One cup less"
            disabled={cups <= 1}
            onClick={() => setCups(cups - 1)}
          >
            <Minus size={16} />
          </Button>
          <span
            aria-live="polite"
            style={{
              minWidth: "3ch",
              textAlign: "center",
              fontSize: "2.5rem",
              fontWeight: 600,
            }}
          >
            {cups}
          </span>
          <Button
            variant="outline"
            size="icon"
            aria-label="One cup more"
            disabled={cups >= 16}
            onClick={() => setCups(cups + 1)}
          >
            <Plus size={16} />
          </Button>
        </div>
        <DrawerFooter>
          <DrawerClose>Save goal</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
