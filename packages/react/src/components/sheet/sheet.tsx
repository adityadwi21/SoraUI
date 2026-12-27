import { forwardRef } from "react";
import { X } from "../../utils/icons";
import { cx } from "../../utils/part";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "../drawer/drawer";
import type { SheetContentProps, SheetProps } from "./sheet.types";

/** A Drawer laid out as a panel: a header, a body that grows, and a footer. */
export function Sheet(props: SheetProps) {
  return <Drawer {...props} />;
}

export const SheetContent = forwardRef<HTMLDivElement, SheetContentProps>(
  (
    { side = "right", showCloseButton = true, className, children, ...props },
    ref,
  ) => (
    <DrawerContent
      ref={ref}
      side={side}
      className={cx("sora-sheet", className)}
      {...props}
    >
      {children}
      {showCloseButton && (
        <DrawerClose className="sora-sheet__close" aria-label="Close">
          <X size={16} aria-hidden="true" />
        </DrawerClose>
      )}
    </DrawerContent>
  ),
);
SheetContent.displayName = "SheetContent";

export {
  DrawerTrigger as SheetTrigger,
  DrawerHeader as SheetHeader,
  DrawerTitle as SheetTitle,
  DrawerDescription as SheetDescription,
  DrawerFooter as SheetFooter,
  DrawerClose as SheetClose,
};
