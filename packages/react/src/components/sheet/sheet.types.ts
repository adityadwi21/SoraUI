import type {
  DrawerCloseProps,
  DrawerContentProps,
  DrawerDescriptionProps,
  DrawerFooterProps,
  DrawerHeaderProps,
  DrawerProps,
  DrawerSide,
  DrawerTitleProps,
  DrawerTriggerProps,
} from "../drawer/drawer.types";

export interface SheetProps extends Omit<DrawerProps, "side"> {}
export interface SheetTriggerProps extends DrawerTriggerProps {}
export interface SheetContentProps extends DrawerContentProps {
  /** The edge it slides in from. */
  side?: DrawerSide | undefined;
  /** Shows a close button in the corner. */
  showCloseButton?: boolean | undefined;
}
export interface SheetHeaderProps extends DrawerHeaderProps {}
export interface SheetTitleProps extends DrawerTitleProps {}
export interface SheetDescriptionProps extends DrawerDescriptionProps {}
export interface SheetFooterProps extends DrawerFooterProps {}
export interface SheetCloseProps extends DrawerCloseProps {}
