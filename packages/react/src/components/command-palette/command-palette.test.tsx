import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CommandPalette, CommandItem } from "./command-palette";

describe("CommandPalette Component & A11y", () => {
  it("opens palette, renders search input, and selects command item", async () => {
    const user = userEvent.setup();
    const handleSelect = vi.fn();

    render(
      <CommandPalette open={true}>
        <CommandItem onSelect={handleSelect}>Search Docs</CommandItem>
      </CommandPalette>,
    );

    expect(
      screen.getByRole("dialog", { name: "Command palette" }),
    ).toBeInTheDocument();
    const item = screen.getByRole("option", { name: "Search Docs" });
    await user.click(item);

    expect(handleSelect).toHaveBeenCalled();
  });

  it("toggles open state on global Cmd+K or Ctrl+K keydown", () => {
    const handleOpenChange = vi.fn();
    render(<CommandPalette open={false} onOpenChange={handleOpenChange} />);

    window.dispatchEvent(
      new KeyboardEvent("keydown", { key: "k", metaKey: true }),
    );
    expect(handleOpenChange).toHaveBeenCalledWith(true);
  });

  it("calls the latest onOpenChange from the keyboard shortcut", () => {
    const first = vi.fn();
    const latest = vi.fn();
    const { rerender } = render(
      <CommandPalette open={false} onOpenChange={first} />,
    );
    rerender(<CommandPalette open={false} onOpenChange={latest} />);

    fireEvent.keyDown(window, { key: "k", metaKey: true });
    expect(first).not.toHaveBeenCalled();
    expect(latest).toHaveBeenCalledWith(true);
  });

  it("closes on Escape key press", () => {
    const handleOpenChange = vi.fn();
    render(
      <CommandPalette open={true} onOpenChange={handleOpenChange}>
        <CommandItem>Option 1</CommandItem>
      </CommandPalette>,
    );

    fireEvent.keyDown(document, { key: "Escape" });
    expect(handleOpenChange).toHaveBeenCalledWith(false);
  });

  it("does not trigger onSelect when item is disabled", async () => {
    const user = userEvent.setup();
    const handleSelect = vi.fn();

    render(
      <CommandPalette open={true}>
        <CommandItem disabled onSelect={handleSelect}>
          Disabled Item
        </CommandItem>
      </CommandPalette>,
    );

    const item = screen.getByRole("option", { name: "Disabled Item" });
    expect(item).toHaveAttribute("aria-disabled", "true");
    await user.click(item);
    expect(handleSelect).not.toHaveBeenCalled();
  });

  it("filters items by the typed text and reports when nothing matches", async () => {
    const user = userEvent.setup();
    render(
      <CommandPalette open={true}>
        <CommandItem>Search Docs</CommandItem>
        <CommandItem>Open Settings</CommandItem>
      </CommandPalette>,
    );
    const input = screen.getByRole("combobox");

    await user.type(input, "sett");
    expect(screen.getAllByRole("option")).toHaveLength(1);
    expect(screen.getByRole("option")).toHaveTextContent("Open Settings");

    await user.type(input, "zzz");
    expect(screen.queryByRole("option")).toBeNull();
    expect(screen.getByRole("status")).toHaveTextContent("No results found.");
  });

  it("moves with the arrow keys, skips disabled items and selects with Enter", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <CommandPalette open={true}>
        <CommandItem>First</CommandItem>
        <CommandItem disabled>Second</CommandItem>
        <CommandItem onSelect={onSelect}>Third</CommandItem>
      </CommandPalette>,
    );
    const input = screen.getByRole("combobox");
    const third = screen.getByRole("option", { name: "Third" });

    await user.type(input, "{ArrowDown}");
    expect(third).toHaveAttribute("aria-selected", "true");
    expect(input).toHaveAttribute("aria-activedescendant", third.id);

    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});
