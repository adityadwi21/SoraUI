import {
  createContext,
  forwardRef,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { PanelLeft } from "../../utils/icons";
import { useMediaQuery } from "@soraui/hooks";
import { cloneAsChild } from "../../utils/as-child";
import { chain } from "../../utils/events";
import { createPart, cx } from "../../utils/part";
import { useReadingDirection } from "../direction/direction";
import { Sheet, SheetContent } from "../sheet/sheet";
import { Skeleton } from "../skeleton/skeleton";
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip/tooltip";
import type {
  SidebarContentProps,
  SidebarFooterProps,
  SidebarGroupActionProps,
  SidebarGroupContentProps,
  SidebarGroupLabelProps,
  SidebarGroupProps,
  SidebarHeaderProps,
  SidebarInsetProps,
  SidebarMenuActionProps,
  SidebarMenuBadgeProps,
  SidebarMenuButtonProps,
  SidebarMenuItemProps,
  SidebarMenuProps,
  SidebarMenuSkeletonProps,
  SidebarMenuSubButtonProps,
  SidebarMenuSubItemProps,
  SidebarMenuSubProps,
  SidebarProps,
  SidebarProviderProps,
  SidebarRailProps,
  SidebarSeparatorProps,
  SidebarTriggerProps,
} from "./sidebar.types";

interface SidebarContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  /** Small screens show the sidebar in a sheet, which opens on its own. */
  isMobile: boolean;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  toggle: () => void;
}

const SidebarContext = createContext<SidebarContextValue | null>(null);

export function useSidebar(): SidebarContextValue {
  const context = useContext(SidebarContext);
  if (!context)
    throw new Error("useSidebar must be used inside SidebarProvider");
  return context;
}

/** Ctrl+B or Cmd+B opens and closes the sidebar. */
export const SidebarProvider = forwardRef<HTMLDivElement, SidebarProviderProps>(
  (
    { defaultOpen = true, open: openProp, onOpenChange, className, ...props },
    ref,
  ) => {
    const [openState, setOpenState] = useState(defaultOpen);
    const open = openProp ?? openState;
    const setOpen = useCallback(
      (next: boolean) => {
        setOpenState(next);
        onOpenChange?.(next);
      },
      [onOpenChange],
    );
    const [openMobile, setOpenMobile] = useState(false);
    const isMobile = useMediaQuery("(max-width: 767px)");

    const toggle = useCallback(() => {
      if (isMobile) setOpenMobile((current) => !current);
      else setOpen(!open);
    }, [isMobile, open, setOpen]);

    useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key.toLowerCase() !== "b" || !(e.ctrlKey || e.metaKey)) return;
        // Ctrl+B means bold in a text editor
        if ((e.target as HTMLElement | null)?.isContentEditable) return;
        e.preventDefault();
        toggle();
      };
      document.addEventListener("keydown", handleKeyDown);
      return () => document.removeEventListener("keydown", handleKeyDown);
    }, [toggle]);

    const value = useMemo(
      () => ({ open, setOpen, isMobile, openMobile, setOpenMobile, toggle }),
      [open, setOpen, isMobile, openMobile, toggle],
    );

    return (
      <SidebarContext.Provider value={value}>
        <div
          ref={ref}
          className={cx("sora-sidebar-layout", className)}
          {...props}
        />
      </SidebarContext.Provider>
    );
  },
);
SidebarProvider.displayName = "SidebarProvider";

export const Sidebar = forwardRef<HTMLDivElement, SidebarProps>(
  (
    {
      side = "left",
      variant = "sidebar",
      collapsible = "offcanvas",
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const { open, isMobile, openMobile, setOpenMobile } = useSidebar();
    const direction = useReadingDirection();

    if (isMobile && collapsible !== "none") {
      return (
        <Sheet open={openMobile} onOpenChange={setOpenMobile}>
          <SheetContent
            ref={ref}
            side={
              direction === "rtl" ? (side === "left" ? "right" : "left") : side
            }
            aria-label="Sidebar"
            className={cx("sora-sidebar sora-sidebar--mobile", className)}
            {...props}
          >
            {children}
          </SheetContent>
        </Sheet>
      );
    }

    const isClosed = !open && collapsible !== "none";
    return (
      <div
        ref={ref}
        data-state={isClosed ? "collapsed" : "expanded"}
        className={cx(
          "sora-sidebar",
          `sora-sidebar--${side}`,
          variant !== "sidebar" && `sora-sidebar--${variant}`,
          isClosed && `sora-sidebar--${collapsible}`,
          className,
        )}
        {...props}
      >
        <div className="sora-sidebar__panel">{children}</div>
      </div>
    );
  },
);
Sidebar.displayName = "Sidebar";

export const SidebarTrigger = forwardRef<
  HTMLButtonElement,
  SidebarTriggerProps
>(({ className, onClick, children, ...props }, ref) => {
  const { toggle } = useSidebar();
  return (
    <button
      ref={ref}
      type="button"
      aria-label="Toggle sidebar"
      onClick={chain(onClick, toggle)}
      className={cx("sora-sidebar__trigger", className)}
      {...props}
    >
      {children ?? (
        <PanelLeft
          size={18}
          className="sora-sidebar__trigger-icon"
          aria-hidden="true"
        />
      )}
    </button>
  );
});
SidebarTrigger.displayName = "SidebarTrigger";

/** The edge of the sidebar as a button. The keyboard has SidebarTrigger. */
export const SidebarRail = forwardRef<HTMLButtonElement, SidebarRailProps>(
  ({ className, onClick, ...props }, ref) => {
    const { toggle } = useSidebar();
    return (
      <button
        ref={ref}
        type="button"
        aria-label="Toggle sidebar"
        tabIndex={-1}
        onClick={chain(onClick, toggle)}
        className={cx("sora-sidebar__rail", className)}
        {...props}
      />
    );
  },
);
SidebarRail.displayName = "SidebarRail";

/** The page beside the sidebar. */
export const SidebarInset = createPart<SidebarInsetProps, HTMLElement>(
  "SidebarInset",
  "main",
  "sora-sidebar-inset",
);
export const SidebarHeader = createPart<SidebarHeaderProps, HTMLDivElement>(
  "SidebarHeader",
  "div",
  "sora-sidebar__header",
);
export const SidebarContent = createPart<SidebarContentProps, HTMLDivElement>(
  "SidebarContent",
  "div",
  "sora-sidebar__content",
);
export const SidebarFooter = createPart<SidebarFooterProps, HTMLDivElement>(
  "SidebarFooter",
  "div",
  "sora-sidebar__footer",
);
export const SidebarSeparator = createPart<
  SidebarSeparatorProps,
  HTMLHRElement
>("SidebarSeparator", "hr", "sora-sidebar__separator");
export const SidebarGroup = createPart<SidebarGroupProps, HTMLDivElement>(
  "SidebarGroup",
  "div",
  "sora-sidebar__group",
);
export const SidebarGroupLabel = createPart<
  SidebarGroupLabelProps,
  HTMLDivElement
>("SidebarGroupLabel", "div", "sora-sidebar__group-label");
export const SidebarGroupAction = createPart<
  SidebarGroupActionProps,
  HTMLButtonElement
>(
  "SidebarGroupAction",
  "button",
  "sora-sidebar__group-action",
  {},
  { type: "button" },
);
export const SidebarGroupContent = createPart<
  SidebarGroupContentProps,
  HTMLDivElement
>("SidebarGroupContent", "div", "sora-sidebar__group-content");
export const SidebarMenu = createPart<SidebarMenuProps, HTMLUListElement>(
  "SidebarMenu",
  "ul",
  "sora-sidebar__menu",
);
export const SidebarMenuItem = createPart<SidebarMenuItemProps, HTMLLIElement>(
  "SidebarMenuItem",
  "li",
  "sora-sidebar__menu-item",
);

export const SidebarMenuButton = forwardRef<
  HTMLButtonElement,
  SidebarMenuButtonProps
>(
  (
    {
      asChild = false,
      isActive = false,
      size = "md",
      tooltip,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const { open, isMobile } = useSidebar();
    const slot = {
      ref,
      "aria-current": isActive ? ("page" as const) : undefined,
      className: cx(
        "sora-sidebar__menu-button",
        size !== "md" && `sora-sidebar__menu-button--${size}`,
        isActive && "sora-sidebar__menu-button--active",
        className,
      ),
      ...props,
    };
    const button =
      asChild && isValidElement(children) ? (
        cloneAsChild(children, slot)
      ) : (
        <button type="button" {...slot}>
          {children}
        </button>
      );

    if (!tooltip || open || isMobile) return button;
    return (
      <Tooltip>
        <TooltipTrigger asChild>{button}</TooltipTrigger>
        <TooltipContent placement="right">{tooltip}</TooltipContent>
      </Tooltip>
    );
  },
);
SidebarMenuButton.displayName = "SidebarMenuButton";

export const SidebarMenuAction = createPart<
  SidebarMenuActionProps,
  HTMLButtonElement
>(
  "SidebarMenuAction",
  "button",
  "sora-sidebar__menu-action",
  { showOnHover: false },
  { type: "button" },
);
export const SidebarMenuBadge = createPart<
  SidebarMenuBadgeProps,
  HTMLDivElement
>("SidebarMenuBadge", "div", "sora-sidebar__menu-badge");

export const SidebarMenuSkeleton = forwardRef<
  HTMLDivElement,
  SidebarMenuSkeletonProps
>(({ showIcon = false, className, ...props }, ref) => (
  <div
    ref={ref}
    className={cx("sora-sidebar__menu-skeleton", className)}
    {...props}
  >
    {showIcon && <Skeleton style={{ width: "1rem", height: "1rem" }} />}
    <Skeleton style={{ flex: 1, height: "1rem" }} />
  </div>
));
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton";

export const SidebarMenuSub = createPart<SidebarMenuSubProps, HTMLUListElement>(
  "SidebarMenuSub",
  "ul",
  "sora-sidebar__menu-sub",
);
export const SidebarMenuSubItem = createPart<
  SidebarMenuSubItemProps,
  HTMLLIElement
>("SidebarMenuSubItem", "li", "sora-sidebar__menu-sub-item");

export const SidebarMenuSubButton = forwardRef<
  HTMLAnchorElement,
  SidebarMenuSubButtonProps
>(
  (
    { asChild = false, isActive = false, className, children, ...props },
    ref,
  ) => {
    const slot = {
      ref,
      "aria-current": isActive ? ("page" as const) : undefined,
      className: cx(
        "sora-sidebar__menu-sub-button",
        isActive && "sora-sidebar__menu-sub-button--active",
        className,
      ),
      ...props,
    };
    return asChild && isValidElement(children) ? (
      cloneAsChild(children, slot)
    ) : (
      <a {...slot}>{children}</a>
    );
  },
);
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";
