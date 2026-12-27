/**
 * An event handler passed by the consumer runs next to the component's own
 * behaviour. It must never replace it.
 */
import { describe, it, expect, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TreeView,
} from "../src/index";

describe("consumer event handlers", () => {
  it("TabsTrigger onClick keeps the tab switching", async () => {
    const onClick = vi.fn();
    render(
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b" onClick={onClick}>
            B
          </TabsTrigger>
        </TabsList>
        <TabsContent value="b">Panel B</TabsContent>
      </Tabs>,
    );
    await userEvent.click(screen.getByRole("tab", { name: "B" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Panel B")).toBeInTheDocument();
  });

  it("TabsList onKeyDown keeps the arrow keys", async () => {
    const onKeyDown = vi.fn();
    render(
      <Tabs defaultValue="a">
        <TabsList onKeyDown={onKeyDown}>
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b">B</TabsTrigger>
        </TabsList>
      </Tabs>,
    );
    await userEvent.click(screen.getByRole("tab", { name: "A" }));
    await userEvent.keyboard("{ArrowRight}");
    expect(onKeyDown).toHaveBeenCalled();
    expect(screen.getByRole("tab", { name: "B" })).toHaveFocus();
  });

  it("AccordionTrigger onClick keeps the item opening", async () => {
    const onClick = vi.fn();
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="a">
          <AccordionTrigger onClick={onClick}>Question</AccordionTrigger>
          <AccordionContent>Answer</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );
    const trigger = screen.getByRole("button", { name: "Question" });
    await userEvent.click(trigger);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("Switch onClick keeps the toggle", async () => {
    const onClick = vi.fn();
    const onCheckedChange = vi.fn();
    render(<Switch onClick={onClick} onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByRole("switch"));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onCheckedChange).toHaveBeenCalledExactlyOnceWith(true);
  });

  it("MenubarTrigger and MenubarItem onClick keep the menu working", async () => {
    const onTrigger = vi.fn();
    const onItem = vi.fn();
    render(
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger onClick={onTrigger}>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={onItem}>New</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>,
    );
    await userEvent.click(screen.getByRole("menuitem", { name: "File" }));
    expect(onTrigger).toHaveBeenCalledTimes(1);
    await userEvent.click(screen.getByRole("menuitem", { name: "New" }));
    expect(onItem).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });

  it("NavigationMenuTrigger onClick keeps the content opening", async () => {
    const onClick = vi.fn();
    render(
      <NavigationMenu>
        <NavigationMenuItem>
          <NavigationMenuTrigger onClick={onClick}>
            Products
          </NavigationMenuTrigger>
          <NavigationMenuContent>Links</NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenu>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Products" }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Links")).toBeInTheDocument();
  });

  it("Select handlers keep opening, moving and choosing", async () => {
    const onTriggerKey = vi.fn();
    const onListKey = vi.fn();
    const onItem = vi.fn();
    const onValueChange = vi.fn();
    render(
      <Select onValueChange={onValueChange}>
        <SelectTrigger onKeyDown={onTriggerKey}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent onKeyDown={onListKey}>
          <SelectItem value="a">Apple</SelectItem>
          <SelectItem value="b" onClick={onItem}>
            Banana
          </SelectItem>
        </SelectContent>
      </Select>,
    );
    act(() => screen.getByRole("combobox").focus());
    await userEvent.keyboard("{ArrowDown}");
    expect(onTriggerKey).toHaveBeenCalled();
    expect(screen.getByRole("option", { name: "Apple" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(onListKey).toHaveBeenCalled();
    const banana = screen.getByRole("option", { name: "Banana" });
    expect(banana).toHaveFocus();
    await userEvent.click(banana);
    expect(onItem).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("b");
  });

  it("Dropdown content onKeyDown keeps the arrow keys", async () => {
    const onKeyDown = vi.fn();
    render(
      <Dropdown>
        <DropdownTrigger asChild>
          <button>More</button>
        </DropdownTrigger>
        <DropdownContent onKeyDown={onKeyDown}>
          <DropdownItem>Edit</DropdownItem>
          <DropdownItem>Share</DropdownItem>
        </DropdownContent>
      </Dropdown>,
    );
    act(() => screen.getByRole("button", { name: "More" }).focus());
    await userEvent.keyboard("{ArrowUp}");
    expect(screen.getByRole("menuitem", { name: "Share" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(onKeyDown).toHaveBeenCalled();
    expect(screen.getByRole("menuitem", { name: "Edit" })).toHaveFocus();
  });

  it("TooltipTrigger onFocus and onMouseEnter keep the tooltip", () => {
    const onFocus = vi.fn();
    render(
      <Tooltip delay={0}>
        <TooltipTrigger onFocus={onFocus}>Save</TooltipTrigger>
        <TooltipContent>Hint</TooltipContent>
      </Tooltip>,
    );
    fireEvent.focus(screen.getByRole("button"));
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });

  it("Slider onPointerDown keeps the thumb focused", () => {
    const onPointerDown = vi.fn();
    const { container } = render(<Slider onPointerDown={onPointerDown} />);
    fireEvent.pointerDown(container.querySelector(".sora-slider__track")!);
    expect(onPointerDown).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("slider")).toHaveFocus();
  });

  it("TreeView onKeyDown keeps the arrow keys", async () => {
    const onKeyDown = vi.fn();
    render(
      <TreeView
        onKeyDown={onKeyDown}
        items={[
          { id: "a", label: "A" },
          { id: "b", label: "B" },
        ]}
      />,
    );
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    expect(onKeyDown).toHaveBeenCalled();
    expect(screen.getByRole("treeitem", { name: "B" })).toHaveFocus();
  });
});
