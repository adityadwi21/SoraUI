import { describe, it, expect, vi, afterEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTitle,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  Dialog,
  DialogContent,
  DialogTitle,
  Drawer,
  DrawerContent,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  ThemeScope,
} from "../src";
import { responsiveColumns } from "../src/utils/grid";

afterEach(() => vi.restoreAllMocks());

describe("overlays inside a ThemeScope", () => {
  const overlays: Record<string, ReactElement> = {
    Popover: (
      <Popover defaultOpen>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent>Overlay</PopoverContent>
      </Popover>
    ),
    Drawer: (
      <Drawer defaultOpen>
        <DrawerContent>Overlay</DrawerContent>
      </Drawer>
    ),
    Dialog: (
      <Dialog defaultOpen>
        <DialogContent>
          <DialogTitle>Overlay</DialogTitle>
        </DialogContent>
      </Dialog>
    ),
    AlertDialog: (
      <AlertDialog defaultOpen>
        <AlertDialogContent>
          <AlertDialogTitle>Overlay</AlertDialogTitle>
        </AlertDialogContent>
      </AlertDialog>
    ),
  };

  it.each(Object.entries(overlays))(
    "%s keeps the theme and the mode of the scope",
    async (_name, overlay) => {
      render(<ThemeScope theme="midnight">{overlay}</ThemeScope>);
      const themed = (await screen.findByText("Overlay")).closest(
        "[data-theme]",
      );
      expect(themed).toHaveAttribute("data-theme", "midnight");
      expect(themed).toHaveAttribute("data-mode", "dark");
    },
  );
});

describe("ContextMenu near the viewport edge", () => {
  it("moves back inside the viewport", async () => {
    const root = document.documentElement;
    vi.spyOn(root, "clientWidth", "get").mockReturnValue(375);
    vi.spyOn(root, "clientHeight", "get").mockReturnValue(700);
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      width: 200,
      height: 100,
    } as DOMRect);

    render(
      <ContextMenu>
        <ContextMenuTrigger>Area</ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem>Copy</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByText("Area"), {
      clientX: 360,
      clientY: 690,
    });
    expect(await screen.findByRole("menu")).toHaveStyle({
      left: "167px",
      top: "592px",
    });
  });
});

describe("Select label", () => {
  const select = (value: string) => (
    <Select value={value}>
      <SelectTrigger>
        <SelectValue placeholder="Pick" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Red Apple</SelectItem>
        <SelectItem value="grape">Green Grape</SelectItem>
      </SelectContent>
    </Select>
  );

  it("shows the item label, not the raw value, before the list was opened", () => {
    const { rerender } = render(select("apple"));
    expect(screen.getByRole("combobox")).toHaveTextContent("Red Apple");
    rerender(select("grape"));
    expect(screen.getByRole("combobox")).toHaveTextContent("Green Grape");
    rerender(select(""));
    expect(screen.getByRole("combobox")).toHaveTextContent("Pick");
  });
});

describe("responsiveColumns", () => {
  it("caps the column count and lets a column shrink to its container", () => {
    expect(responsiveColumns(4, "11rem", "1rem")).toBe(
      "repeat(auto-fill, minmax(min(100%, max(11rem, (100% - 3 * 1rem) / 4)), 1fr))",
    );
  });
});
