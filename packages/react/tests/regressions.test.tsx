import { describe, it, expect, vi } from "vitest";
import { useState } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogTrigger,
  Calendar,
  Combobox,
  DashboardShell,
  DataTable,
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
  FileUploader,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  NumberInput,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Slider,
  ToastProvider,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useToast,
} from "../src";

describe("asChild triggers keep the child's own behaviour", () => {
  it("Dialog trigger and close run the child's onClick and keep its className", async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();
    const onClose = vi.fn();
    render(
      <Dialog>
        <DialogTrigger asChild>
          <button className="mine" onClick={onOpen}>
            Open
          </button>
        </DialogTrigger>
        <DialogContent>
          <DialogClose asChild>
            <button onClick={onClose}>Done</button>
          </DialogClose>
        </DialogContent>
      </Dialog>,
    );

    const trigger = screen.getByText("Open");
    expect(trigger).toHaveClass("mine");
    await user.click(trigger);
    expect(onOpen).toHaveBeenCalledTimes(1);

    await user.click(screen.getByText("Done"));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("Popover trigger runs the child's onClick and preserves its ref", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const ref = { current: null as HTMLButtonElement | null };
    render(
      <Popover>
        <PopoverTrigger asChild>
          <button ref={ref} className="mine" onClick={onClick}>
            Open
          </button>
        </PopoverTrigger>
        <PopoverContent>Body</PopoverContent>
      </Popover>,
    );
    await user.click(screen.getByText("Open"));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(ref.current).toBe(screen.getByText("Open"));
    expect(screen.getByText("Open")).toHaveClass("mine");
  });

  it("Tooltip trigger keeps the child's className and focus handler", () => {
    const onFocus = vi.fn();
    render(
      <Tooltip delay={0}>
        <TooltipTrigger asChild>
          <button className="mine" onFocus={onFocus}>
            Info
          </button>
        </TooltipTrigger>
        <TooltipContent>Hint</TooltipContent>
      </Tooltip>,
    );
    fireEvent.focus(screen.getByText("Info"));
    expect(onFocus).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    expect(screen.getByText("Info")).toHaveClass("mine");
  });

  it("AlertDialog trigger runs its own onClick as well as the child's", async () => {
    const user = userEvent.setup();
    const own = vi.fn();
    const child = vi.fn();
    render(
      <AlertDialog>
        <AlertDialogTrigger asChild onClick={own}>
          <button onClick={child}>Delete</button>
        </AlertDialogTrigger>
        <AlertDialogContent>Sure?</AlertDialogContent>
      </AlertDialog>,
    );
    await user.click(screen.getByText("Delete"));
    expect(own).toHaveBeenCalledTimes(1);
    expect(child).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });
});

describe("floating content", () => {
  it("Popover keeps its position when a custom style is passed", () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent style={{ width: 300 }}>Body</PopoverContent>
      </Popover>,
    );
    const content = screen.getByRole("dialog");
    expect(content.style.position).toBe("fixed");
    expect(content.style.width).toBe("300px");
  });

  it("Popover trapFocus moves focus inside and cycles Tab", async () => {
    const user = userEvent.setup();
    render(
      <Popover>
        <PopoverTrigger>Open</PopoverTrigger>
        <PopoverContent trapFocus>
          <button>First</button>
          <button>Last</button>
        </PopoverContent>
      </Popover>,
    );
    await user.click(screen.getByText("Open"));
    await vi.waitFor(() => expect(screen.getByText("First")).toHaveFocus());
    await user.tab({ shift: true });
    expect(screen.getByText("Last")).toHaveFocus();
  });

  it("Tooltip does not open after its trigger unmounts", () => {
    vi.useFakeTimers();
    try {
      const onOpenChange = vi.fn();
      const { unmount } = render(
        <Tooltip delay={100} onOpenChange={onOpenChange}>
          <TooltipTrigger>Info</TooltipTrigger>
        </Tooltip>,
      );
      fireEvent.focus(screen.getByText("Info"));
      unmount();
      vi.advanceTimersByTime(500);
      expect(onOpenChange).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });

  it("HoverCard stays open while the pointer is over its content", () => {
    vi.useFakeTimers();
    try {
      render(
        <HoverCard openDelay={0} closeDelay={100}>
          <HoverCardTrigger>User</HoverCardTrigger>
          <HoverCardContent>Profile</HoverCardContent>
        </HoverCard>,
      );
      fireEvent.mouseEnter(screen.getByText("User"));
      fireEvent.mouseLeave(screen.getByText("User"));
      fireEvent.mouseEnter(screen.getByText("Profile"));
      act(() => void vi.advanceTimersByTime(500));
      expect(screen.getByText("Profile")).toBeInTheDocument();

      fireEvent.mouseLeave(screen.getByText("Profile"));
      act(() => void vi.advanceTimersByTime(500));
      expect(screen.queryByText("Profile")).not.toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("overlays", () => {
  it("Dialog moves focus inside when it opens", async () => {
    const user = userEvent.setup();
    render(
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <button>Inside</button>
        </DialogContent>
      </Dialog>,
    );
    await user.click(screen.getByText("Open"));
    await vi.waitFor(() => expect(screen.getByText("Inside")).toHaveFocus());
    await user.tab();
    expect(screen.getByText("Inside")).toHaveFocus();
  });

  it("Escape closes only the topmost layer", async () => {
    const user = userEvent.setup();
    render(
      <Dialog defaultOpen>
        <DialogContent>
          <Popover>
            <PopoverTrigger>More</PopoverTrigger>
            <PopoverContent>Details</PopoverContent>
          </Popover>
        </DialogContent>
      </Dialog>,
    );
    await user.click(screen.getByText("More"));
    await user.keyboard("{Escape}");
    expect(screen.queryByText("Details")).not.toBeInTheDocument();
    expect(screen.getByText("More")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByText("More")).not.toBeInTheDocument();
  });

  it("a new toast does not restart the timer of earlier ones", () => {
    vi.useFakeTimers();
    try {
      let push: ReturnType<typeof useToast>["toast"];
      function Grab() {
        push = useToast().toast;
        return null;
      }
      render(
        <ToastProvider>
          <Grab />
        </ToastProvider>,
      );
      act(() => void push({ title: "First", duration: 1000 }));
      act(() => void vi.advanceTimersByTime(800));
      act(() => void push({ title: "Second", duration: 1000 }));
      act(() => void vi.advanceTimersByTime(300));
      expect(screen.queryByText("First")).not.toBeInTheDocument();
      expect(screen.getByText("Second")).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("DataTable", () => {
  const rows = [
    { id: 1, name: "Ann" },
    { id: 2, name: "Bob" },
    { id: 3, name: "Cid" },
    { id: 4, name: "Dee" },
  ];
  const columns = [
    { header: "Name", accessorKey: "name" as const, sortable: true },
  ];

  it("keeps the selection on the chosen rows across pages and sorting", async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();
    render(
      <DataTable
        data={rows}
        columns={columns}
        pageSize={2}
        selectable
        getRowId={(r) => r.id}
        onSelectionChange={onSelectionChange}
      />,
    );
    await user.click(screen.getByRole("checkbox", { name: "Select row 1" }));
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(
      screen.getByRole("checkbox", { name: "Select row 1" }),
    ).not.toBeChecked();

    await user.click(screen.getByRole("checkbox", { name: "Select row 2" }));
    expect(onSelectionChange).toHaveBeenLastCalledWith([rows[0], rows[3]]);
  });

  it("returns to a valid page when the data shrinks", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <DataTable data={rows} columns={columns} pageSize={2} />,
    );
    await user.click(screen.getByRole("button", { name: "Next" }));
    rerender(
      <DataTable data={rows.slice(0, 1)} columns={columns} pageSize={2} />,
    );
    expect(screen.getByText("Ann")).toBeInTheDocument();
  });

  it("follows pageSize changes", () => {
    const { rerender } = render(
      <DataTable data={rows} columns={columns} pageSize={2} />,
    );
    rerender(<DataTable data={rows} columns={columns} pageSize={4} />);
    expect(screen.getByText("Dee")).toBeInTheDocument();
  });

  it("sorts from the keyboard", async () => {
    const user = userEvent.setup();
    render(<DataTable data={rows} columns={columns} searchable={false} />);
    await user.tab();
    await user.keyboard("{Enter}");
    expect(screen.getByRole("columnheader", { name: "Name" })).toHaveAttribute(
      "aria-sort",
      "ascending",
    );
  });
});

describe("numeric inputs", () => {
  it("NumberInput lets the user type a value whose first digits are below min", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <NumberInput
        aria-label="Qty"
        defaultValue={20}
        min={10}
        max={99}
        onValueChange={onValueChange}
      />,
    );
    const input = screen.getByRole("spinbutton");
    await user.clear(input);
    await user.type(input, "55");
    expect(input).toHaveValue(55);
    expect(onValueChange).toHaveBeenLastCalledWith(55);
    for (const [v] of onValueChange.mock.calls) {
      expect(v).toBeGreaterThanOrEqual(10);
    }
  });

  it("NumberInput clamps on blur and avoids floating point drift", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <NumberInput
        defaultValue={0.1}
        step={0.2}
        max={5}
        onValueChange={onValueChange}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Increment value" }));
    expect(onValueChange).toHaveBeenLastCalledWith(0.3);

    const input = screen.getByRole("spinbutton");
    await user.clear(input);
    await user.type(input, "80");
    await user.tab();
    expect(input).toHaveValue(5);
    expect(onValueChange).toHaveBeenLastCalledWith(5);
  });

  it("Slider steps relative to min without floating point drift", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <Slider
        key="a"
        defaultValue={5}
        min={5}
        max={25}
        step={10}
        onValueChange={onValueChange}
      />,
    );
    await user.tab();
    await user.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenLastCalledWith(15);

    rerender(
      <Slider
        key="b"
        defaultValue={0.2}
        min={0}
        max={1}
        step={0.1}
        onValueChange={onValueChange}
      />,
    );
    await user.tab();
    await user.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenLastCalledWith(0.3);
  });
});

describe("FileUploader accept", () => {
  const drop = (files: File[]) =>
    fireEvent.drop(screen.getByRole("button"), {
      dataTransfer: {
        files: Object.assign(files, { item: (i: number) => files[i] ?? null }),
      },
    });

  it("rejects dropped files that do not match accept", () => {
    const onFilesChange = vi.fn();
    render(
      <FileUploader
        accept="image/*,.pdf"
        multiple
        onFilesChange={onFilesChange}
      />,
    );
    drop([new File(["x"], "run.exe", { type: "application/x-msdownload" })]);
    expect(onFilesChange).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("run.exe");

    const png = new File(["x"], "a.png", { type: "image/png" });
    const pdf = new File(["x"], "B.PDF", { type: "" });
    drop([png, pdf]);
    expect(onFilesChange).toHaveBeenLastCalledWith([png, pdf]);
  });
});

describe("Calendar", () => {
  it("keeps weekday alignment when outside days are hidden", () => {
    // August 2026 starts on a Saturday
    render(
      <Calendar defaultMonth={new Date(2026, 7, 1)} showOutsideDays={false} />,
    );
    const first = screen.getByRole("gridcell", { name: "August 1, 2026" });
    const row = first.closest('[role="row"]')!;
    expect(Array.from(row.children).indexOf(first)).toBe(6);
    expect(
      screen.queryByRole("gridcell", { name: "July 31, 2026" }),
    ).not.toBeInTheDocument();
  });
});

describe("Combobox options", () => {
  const options = [
    { value: "next", label: "Next.js" },
    { value: "remix", label: "Remix" },
    { value: "nuxt", label: "Nuxt.js" },
  ];

  it("filters by label, hides the empty text, and shows the selected label", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Combobox
        options={options}
        emptyText="Nothing"
        onValueChange={onValueChange}
      />,
    );
    const input = screen.getByRole("combobox") as HTMLInputElement;
    await user.click(input);
    expect(screen.queryByText("Nothing")).not.toBeInTheDocument();

    await user.type(input, "rem");
    expect(screen.getAllByRole("option")).toHaveLength(1);
    await user.keyboard("{ArrowDown}{Enter}");
    expect(onValueChange).toHaveBeenLastCalledWith("remix");
    expect(input).toHaveValue("Remix");
  });

  it("navigates in visual order after the filter is cleared", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Combobox options={options} onValueChange={onValueChange} />);
    const input = screen.getByRole("combobox");
    await user.click(input);
    await user.type(input, "nuxt");
    await user.clear(input);
    await user.keyboard("{ArrowDown}{Enter}");
    expect(onValueChange).toHaveBeenLastCalledWith("next");
  });

  it("survives items whose children and values are new on every render", async () => {
    const user = userEvent.setup();
    function Host() {
      const [n, setN] = useState(0);
      return (
        <>
          <button onClick={() => setN(n + 1)}>Rerender {n}</button>
          <Combobox
            options={options.map((o) => ({ ...o, icon: <i>{n}</i> }))}
            defaultOpen
          />
        </>
      );
    }
    render(<Host />);
    await user.click(screen.getByText("Rerender 0"));
    expect(screen.getByText("Rerender 1")).toBeInTheDocument();
  });
});

describe("DashboardShell", () => {
  it("opens and closes the sidebar from the mobile menu button", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <DashboardShell navigation={[]}>Page</DashboardShell>,
    );
    const sidebar = container.querySelector(".sora-dashboard-sidebar")!;
    const toggle = container.querySelector(".sora-mobile-menu-toggle")!;
    expect(sidebar).not.toHaveAttribute("data-mobile-open");

    fireEvent.click(toggle);
    expect(sidebar).toHaveAttribute("data-mobile-open");
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    await user.keyboard("{Escape}");
    expect(sidebar).not.toHaveAttribute("data-mobile-open");
  });
});
